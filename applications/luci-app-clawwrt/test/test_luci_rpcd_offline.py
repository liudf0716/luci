#!/usr/bin/env python3
"""
Offline sandboxed behavioral test suite for `luci.clawwrt` RPCD methods and
`clawwrt-stream` CGI handler (zero router/SSH/network dependencies).

Exercises the real shell + embedded Lua code in:
  - applications/luci-app-clawwrt/root/usr/libexec/rpcd/luci.clawwrt
  - applications/luci-app-clawwrt/root/www/cgi-bin/clawwrt-stream
using lightweight temporary shims for `jshn.sh`, `uci`, `ubus`, `apk`, and
`luci.jsonc` / `luci.model.uci`.
"""

from __future__ import annotations

import sys
sys.dont_write_bytecode = True

import json
import os
import subprocess
import tempfile
import unittest
from pathlib import Path

LUCI_ROOT = Path(__file__).resolve().parents[3]
RPCD_SCRIPT = LUCI_ROOT / "applications/luci-app-clawwrt/root/usr/libexec/rpcd/luci.clawwrt"
CGI_SCRIPT = LUCI_ROOT / "applications/luci-app-clawwrt/root/www/cgi-bin/clawwrt-stream"

MOCK_JSHN_SH = r"""#!/bin/sh
# Minimal pure-POSIX + Python3 jshn.sh shim for offline RPCD testing.
JSHN_STATE_FILE="${JSHN_STATE_FILE:-/tmp/jshn_state.$$}"
json_init() {
    printf '{"doc":{},"stack":[]}' > "$JSHN_STATE_FILE"
}
json_load() {
    JSHN_IN="$1"
}
json_get_var() {
    _var="$1"; _key="$2"
    _tmp="${JSHN_STATE_FILE}.val"
    JSHN_PAYLOAD="${JSHN_IN:-}" python3 - "$_key" "$_tmp" <<'PY'
import json, os, sys
raw = os.environ.get("JSHN_PAYLOAD", "")
out = ""
try:
    d = json.loads(raw) if raw.strip() else {}
    v = d.get(sys.argv[1], "")
    if v is None:
        out = ""
    elif isinstance(v, bool):
        out = "1" if v else "0"
    else:
        out = str(v)
except Exception:
    pass
with open(sys.argv[2], "w", encoding="utf-8") as fh:
    fh.write(out)
PY
    IFS= read -r "${_var?}" < "$_tmp" || true
    # Preserve multi-line strings if any
    eval "$_var=\$(cat \"\$_tmp\"; printf x); $_var=\${$_var%x}"
    rm -f "$_tmp"
}
_jshn_op() {
    python3 - "$JSHN_STATE_FILE" "$@" <<'PY'
import json, sys
p = sys.argv[1]
op = sys.argv[2]
try:
    with open(p, "r", encoding="utf-8") as fh:
        st = json.load(fh)
except Exception:
    st = {"doc": {}, "stack": []}
target = st["doc"]
for k in st["stack"]:
    target = target[k]
if op in ("obj", "arr"):
    key = sys.argv[3]
    val = {} if op == "obj" else []
    if isinstance(target, list):
        target.append(val)
    else:
        target[key] = val
    st["stack"].append(len(target) - 1 if isinstance(target, list) else key)
elif op == "close":
    if st["stack"]:
        st["stack"].pop()
elif op in ("str", "int", "bool"):
    k = sys.argv[3]
    raw_v = sys.argv[4] if len(sys.argv) > 4 else ""
    if op == "str":
        v = raw_v
    elif op == "int":
        try:
            v = int(raw_v)
        except Exception:
            v = 0
    else:
        v = str(raw_v) in ("1", "true", "True")
    if isinstance(target, list):
        target.append(v)
    else:
        target[k] = v
with open(p, "w", encoding="utf-8") as fh:
    json.dump(st, fh)
PY
}
json_add_object() { _jshn_op obj "${1:-}"; }
json_close_object() { _jshn_op close; }
json_add_array() { _jshn_op arr "${1:-}"; }
json_close_array() { _jshn_op close; }
json_add_string() { _jshn_op str "$1" "${2:-}"; }
json_add_int() { _jshn_op int "$1" "${2:-0}"; }
json_add_boolean() { _jshn_op bool "$1" "${2:-0}"; }
json_dump() {
    python3 - "$JSHN_STATE_FILE" <<'PY'
import json, sys
with open(sys.argv[1], "r", encoding="utf-8") as fh:
    st = json.load(fh)
print(json.dumps(st.get("doc", {})))
PY
    rm -f "$JSHN_STATE_FILE"
}
"""

MOCK_UCI_BIN = r"""#!/usr/bin/env python3
import json, os, sys
state_path = os.environ["MOCK_UCI_JSON"]
log_path = os.environ["MOCK_UCI_LOG"]
args = sys.argv[1:]
while args and args[0] in ("-q",):
    args.pop(0)
if not args:
    sys.exit(1)
cmd = args[0]
with open(state_path, "r", encoding="utf-8") as fh:
    db = json.load(fh)

def save():
    with open(state_path, "w", encoding="utf-8") as fh:
        json.dump(db, fh)

with open(log_path, "a", encoding="utf-8") as lf:
    lf.write(" ".join(args) + "\n")

if cmd == "show":
    pkg = args[1]
    lines = db.get("show", {}).get(pkg, [])
    if not lines:
        sys.exit(1)
    for l in lines:
        print(l)
elif cmd == "get":
    key = args[1]
    if key in db.get("kv", {}):
        val = db["kv"][key]
        if isinstance(val, list):
            print(" ".join(val))
        else:
            print(val)
        sys.exit(0)
    sys.exit(1)
elif cmd == "set":
    k, v = args[1].split("=", 1)
    db.setdefault("kv", {})[k] = v
    save()
elif cmd == "add_list":
    k, v = args[1].split("=", 1)
    lst = db.setdefault("kv", {}).setdefault(k, [])
    if not isinstance(lst, list):
        lst = [str(lst)] if lst else []
    lst.append(v)
    db["kv"][k] = lst
    save()
elif cmd in ("commit", "delete", "revert"):
    save()
"""

MOCK_LUA_JSONC = r"""
local M = {}
local function esc(s)
    return (tostring(s):gsub('\\', '\\\\'):gsub('"', '\\"'):gsub('\n', '\\n'):gsub('\r', '\\r'))
end
local function enc(v)
    local t = type(v)
    if t == "nil" then return "null"
    elseif t == "boolean" then return v and "true" or "false"
    elseif t == "number" then return tostring(v)
    elseif t == "string" then return '"' .. esc(v) .. '"'
    elseif t == "table" then
        local is_arr = (#v > 0)
        if not is_arr and next(v) == nil then return "{}" end
        if is_arr then
            local parts = {}
            for i = 1, #v do parts[#parts + 1] = enc(v[i]) end
            return "[" .. table.concat(parts, ",") .. "]"
        else
            local parts = {}
            for k, val in pairs(v) do
                parts[#parts + 1] = '"' .. esc(k) .. '":' .. enc(val)
            end
            return "{" .. table.concat(parts, ",") .. "}"
        end
    end
    return "null"
end
function M.stringify(v) return enc(v) end
return M
"""

MOCK_LUA_UCI = r"""
local M = {}
function M.cursor()
    local c = {}
    function c:get(pkg, sec, opt) return nil end
    function c:foreach(pkg, stype, fn) end
    function c:set(...) end
    function c:delete(...) end
    function c:commit(...) end
    function c:save(...) end
    return c
end
return M
"""


class LuciClawwrtOfflineTests(unittest.TestCase):
    def setUp(self) -> None:
        self.tmp_obj = tempfile.TemporaryDirectory(prefix="luci_rpcd_test_")
        self.tmp = Path(self.tmp_obj.name)
        self.bin_dir = self.tmp / "bin"
        self.lua_dir = self.tmp / "lua"
        self.bin_dir.mkdir()
        (self.lua_dir / "luci/model").mkdir(parents=True)

        self.jshn = self.tmp / "jshn.sh"
        self.jshn.write_text(MOCK_JSHN_SH, encoding="utf-8")

        uci_bin = self.bin_dir / "uci"
        uci_bin.write_text(MOCK_UCI_BIN, encoding="utf-8")
        uci_bin.chmod(0o755)

        apk_bin = self.bin_dir / "apk"
        apk_bin.write_text(
            "#!/bin/sh\necho \"APK_ARGS:$*\" >> \"$MOCK_APK_LOG\"\necho \"OK\"\n",
            encoding="utf-8",
        )
        apk_bin.chmod(0o755)

        ubus_bin = self.bin_dir / "ubus"
        ubus_bin.write_text(
            '#!/bin/sh\nif [ "$1" = "call" ] && [ "$2" = "session" ] && [ "$3" = "access" ]; then\n'
            '  echo \'{"access":false}\'\n  exit 0\nfi\necho "{}"\n',
            encoding="utf-8",
        )
        ubus_bin.chmod(0o755)

        self.dbclient_log = self.tmp / "dbclient.log"
        self.dbclient_log.write_text("", encoding="utf-8")
        for shim, body in {
            "dbclient": '#!/bin/sh\nprintf \'%s\\n\' "$*" >> "$MOCK_DBCLIENT_LOG"\necho \'{"ok":true}\'\n',
            "dropbearkey": "#!/bin/sh\nexit 0\n",
            "mkdir": "#!/bin/sh\nexit 0\n",
        }.items():
            shim_path = self.bin_dir / shim
            shim_path.write_text(body, encoding="utf-8")
            shim_path.chmod(0o755)

        (self.lua_dir / "luci/jsonc.lua").write_text(MOCK_LUA_JSONC, encoding="utf-8")
        (self.lua_dir / "luci/model/uci.lua").write_text(MOCK_LUA_UCI, encoding="utf-8")

        self.uci_json = self.tmp / "uci.json"
        self.uci_log = self.tmp / "uci.log"
        self.apk_log = self.tmp / "apk.log"
        self.uci_log.write_text("", encoding="utf-8")
        self.apk_log.write_text("", encoding="utf-8")
        self.set_uci_db({"show": {}, "kv": {}})

    def tearDown(self) -> None:
        self.tmp_obj.cleanup()

    def set_uci_db(self, data: dict) -> None:
        self.uci_json.write_text(json.dumps(data), encoding="utf-8")

    def call_rpcd(self, method: str, payload: dict) -> dict:
        env = os.environ.copy()
        env["JSHN_SH"] = str(self.jshn)
        env["MOCK_UCI_JSON"] = str(self.uci_json)
        env["MOCK_UCI_LOG"] = str(self.uci_log)
        env["MOCK_APK_LOG"] = str(self.apk_log)
        env["MOCK_DBCLIENT_LOG"] = str(self.dbclient_log)
        env["PATH"] = f"{self.bin_dir}:/home/Dionysia/.local/bin:{env.get('PATH', '')}"
        env["LUA_PATH"] = f"{self.lua_dir}/?.lua;;"

        proc = subprocess.run(
            ["sh", str(RPCD_SCRIPT), "call", method],
            input=json.dumps(payload) + "\n",
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True,
            env=env,
            check=False,
        )
        self.assertEqual(proc.returncode, 0, f"RPCD `{method}` crashed: {proc.stderr}")
        return json.loads(proc.stdout.strip())

    def test_01_uci_read_redacts_compound_secrets(self) -> None:
        self.set_uci_db({
            "show": {
                "wireless": [
                    "wireless.default_radio0.ssid='ChaWRT'",
                    "wireless.default_radio0.key='plain123'",
                    "wireless.default_radio0.sae_password='wpa3_super_secret'",
                ],
                "xfrpc": [
                    "xfrpc.common.token='frp_tok_999'",
                    "xfrpc.web.http_pwd='basic_pw_888'",
                    "xfrpc.stcp0.secret_key='stcp_sk_777'",
                ],
                "network": [
                    "network.wg0.private_key='wg_priv_666'",
                    "network.wgpeer.preshared_key='wg_psk_555'",
                ],
            },
            "kv": {},
        })
        for pkg, leaked in [
            ("wireless", ["plain123", "wpa3_super_secret"]),
            ("xfrpc", ["frp_tok_999", "basic_pw_888", "stcp_sk_777"]),
            ("network", ["wg_priv_666", "wg_psk_555"]),
        ]:
            res = self.call_rpcd("uci_read", {"package": pkg})["result"]["config"]
            for secret in leaked:
                self.assertNotIn(secret, res, f"`uci_read` leaked `{secret}` in `{pkg}`")
            self.assertIn("********", res)

    def test_02_uci_apply_blocks_credentials_and_hook_paths(self) -> None:
        for pkg, opt in [
            ("dhcp", "dhcpscript"),
            ("firewall", "path"),
            ("ipsec", "updown"),
            ("xkcptun", "key"),
            ("wireless", "sae_password"),
        ]:
            out = self.call_rpcd("uci_apply", {
                "package": pkg,
                "section": "sec0",
                "option": opt,
                "value": "/tmp/evil.sh",
            })
            res = out.get("result", out)
            self.assertFalse(res.get("success", True), f"`uci_apply` should reject `{pkg}.{opt}`: {out}")

    def test_03_apply_vlan_protects_reserved_ifaces_and_bad_ips(self) -> None:
        for reserved in ("lan", "wan", "wan6", "loopback"):
            out = self.call_rpcd("apply_vlan_config", {
                "action": "delete",
                "vlan_id": "10",
                "name": reserved,
            })
            self.assertFalse(out["result"]["success"], f"Reserved interface `{reserved}` was not protected")

        bad_ip = self.call_rpcd("apply_vlan_config", {
            "action": "create",
            "vlan_id": "20",
            "name": "guest20",
            "ports": "lan2:u",
            "ipaddr": "999.999.999.999",
            "netmask": "255.255.255.0",
        })
        self.assertFalse(bad_ip["result"]["success"])

    def test_04_apply_apk_package_blocks_option_injection_and_uses_double_dash(self) -> None:
        bad = self.call_rpcd("apply_apk_package", {
            "action": "install",
            "package": "--allow-untrusted",
        })
        self.assertFalse(bad["result"]["success"])
        self.assertEqual(self.apk_log.read_text(encoding="utf-8"), "")

        good = self.call_rpcd("apply_apk_package", {
            "action": "remove",
            "package": "luci-app-ttyd",
        })
        self.assertTrue(good["result"]["success"])
        self.assertIn("APK_ARGS:del -- luci-app-ttyd", self.apk_log.read_text(encoding="utf-8"))

    def test_05_tunnel_and_proxy_reject_reserved_sections(self) -> None:
        for rpc_name, field in [
            ("manage_penetration_proxy", "rule_name"),
            ("manage_xkcptun_tunnel", "tunnel_name"),
        ]:
            for reserved in ("common", "client", "../bad"):
                out = self.call_rpcd(rpc_name, {"action": "delete", field: reserved})
                res = out.get("result", out)
                self.assertFalse(res.get("success", True), f"`{rpc_name}` accepted `{reserved}`: {out}")

    def test_06_manage_portal_access_exact_domain_dedup_and_bool_guard(self) -> None:
        self.set_uci_db({
            "show": {},
            "kv": {
                "wifidogx.common": "wifidogx",
                "wifidogx.common.trusted_domains": ["sub.example.com"],
            },
        })
        self.call_rpcd("manage_portal_access", {
            "action": "add_domain",
            "domain": "example.com",
        })
        saved = json.loads(self.uci_json.read_text(encoding="utf-8"))
        self.assertIn("example.com", saved["kv"]["wifidogx.common.trusted_domains"])

        bad_feat = self.call_rpcd("manage_portal_access", {
            "action": "set_feature",
            "feature": "wired_passed",
            "value": "invalid_non_bool",
        })
        saved_after = json.loads(self.uci_json.read_text(encoding="utf-8"))
        self.assertNotEqual(saved_after["kv"].get("wifidogx.common.wired_passed"), "invalid_non_bool")
        self.assertIsInstance(bad_feat, dict)

    def test_07_clawwrt_stream_caps_preauth_body_and_rejects_unauthenticated(self) -> None:
        env = os.environ.copy()
        env["PATH"] = f"{self.bin_dir}:{env.get('PATH', '')}"
        env["REQUEST_METHOD"] = "POST"
        env["CONTENT_LENGTH"] = "2097152"

        proc = subprocess.run(
            ["sh", str(CGI_SCRIPT)],
            input="{}",
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True,
            env=env,
            check=False,
        )
        self.assertEqual(proc.returncode, 0)
        self.assertTrue(
            "Status: 413" in proc.stdout or "Status: 403" in proc.stdout,
            f"Unexpected CGI response for oversized unauthenticated POST: {proc.stdout}",
        )

    def test_08_vps_ssh_rejects_option_injection_and_invalid_params(self) -> None:
        for bad_payload in [
            {"host": "-Jtouch /tmp/pwn", "port": "22", "user": "root"},
            {"host": "203.0.113.10", "port": "99999", "user": "root"},
            {"host": "203.0.113.10", "port": "22", "user": "-oProxyCommand=id"},
        ]:
            out = self.call_rpcd("test_vps_server", bad_payload)
            self.assertFalse(out["result"]["connected"], f"Accepted unsafe VPS params: {bad_payload}")


    def set_awas_vps(self) -> None:
        self.set_uci_db({
            "show": {"clawwrt": ["clawwrt.awas1=vps"]},
            "kv": {
                "clawwrt.awas1": "vps",
                "clawwrt.awas1.name": "awas1",
                "clawwrt.awas1.host": "203.0.113.10",
                "clawwrt.awas1.port": "22",
                "clawwrt.awas1.user": "root",
            },
        })

    def awas_payload(self, **overrides: str) -> dict:
        payload = {
            "vps_target": "awas1",
            "device_id": "DEV-01",
            "gateway_id": "AABBCCDDEEFF",
            "channel": "apfree",
            "gw_address_v4": "192.168.8.1",
            "gw_interface": "br-lan",
            "once_auth": "0",
        }
        payload.update(overrides)
        return payload

    def test_09_register_awas_device_rejects_metacharacters_before_ssh(self) -> None:
        self.set_awas_vps()
        evil = [
            ("device_id", "x'; touch /tmp/pwn #"),
            ("device_id", "$(id)"),
            ("device_id", "a`id`b"),
            ("device_id", "good\n'; id; '"),
            ("device_id", "a b"),
            ("gateway_id", "AA'BB"),
            ("gateway_id", "AA;BB"),
            ("channel", "x' --json; id #"),
            ("channel", "-oProxyCommand=id"),
            ("gw_address_v4", "1.2.3.4'; id #"),
            ("gw_address_v4", "999.1.1.1"),
            ("gw_address_v4", "1.2.3"),
            ("gw_interface", "br-lan' ; id #"),
            ("gw_interface", "br lan"),
            ("once_auth", "1'; id #"),
            ("once_auth", "2"),
            ("once_auth", "true"),
        ]
        for field, value in evil:
            out = self.call_rpcd("register_awas_device", self.awas_payload(**{field: value}))
            self.assertFalse(out["result"]["success"], f"Accepted unsafe {field}={value!r}")
            self.assertEqual(
                self.dbclient_log.read_text(encoding="utf-8"), "",
                f"dbclient ran despite unsafe {field}={value!r}",
            )

    def test_10_register_awas_device_uses_double_dash_and_quotes_args(self) -> None:
        self.set_awas_vps()
        out = self.call_rpcd("register_awas_device", self.awas_payload(once_auth="1", channel="ch_1:v2"))
        self.assertTrue(out["result"]["success"], out)
        log = self.dbclient_log.read_text(encoding="utf-8")
        self.assertIn(" -- root@203.0.113.10 ", log)
        self.assertLess(log.index(" -- "), log.index("root@203.0.113.10"))
        for expected in [
            "--device-id 'DEV-01'",
            "--gateway-id 'AABBCCDDEEFF'",
            "--channel 'ch_1:v2'",
            "--gw-address-v4 '192.168.8.1'",
            "--gw-interface 'br-lan'",
            "--once-auth '1'",
        ]:
            self.assertIn(expected, log)

    def test_11_xkcptun_1_12_587_capability_probe_and_pinned_deb(self) -> None:
        src = RPCD_SCRIPT.read_text(encoding="utf-8")
        self.assertIn("XKCP_VER='1.12.587'", src)
        self.assertIn("EXPECTED_SHA256='71088a94a63b7bcc4b348633fa036f84fa1b69ff8ca8a73af36b7aa0486f3548'", src)
        self.assertIn("grep -qa 'allow_legacy_unauth' \"$XKCP_BIN\"", src)
        # 1.12.587 removed UDP v1 compat: neither probe nor UCI writes may reference allow_legacy_udp
        self.assertNotIn("allow_legacy_udp", src)
        xkcptun_ui = (LUCI_ROOT / "applications/luci-app-xkcptun/htdocs/luci-static/resources/view/xkcptun.js").read_text(encoding="utf-8")
        self.assertNotIn("allow_legacy_udp", xkcptun_ui)


if __name__ == "__main__":
    unittest.main(verbosity=2)
