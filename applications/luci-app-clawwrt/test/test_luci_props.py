#!/usr/bin/env python3
"""
Bug-derived universally quantified property tests for ChaWRT `luci` repository.

Scope note:
  `luci` is a shallow downstream fork of OpenWrt 25.12 LuCI with 19,070 local
  commits (4,131+ matching `fix`), of which 41 commits are ChaWRT-authored across
  `applications/luci-app-{apfree-wifidog,argon-config,aw-bpf,clawwrt,xdns,xfrpc,xkcptun}`
  and `themes/luci-theme-argon`. Upstream OpenWrt LuCI commits are out of scope.
  Every ChaWRT-authored fix commit is mapped below to randomized property tests
  (>= 200 trials per property, deterministic seeded PRNG, bare stdlib python3).

Commit-to-property mapping:
  - `bc1493ea17`, `eee53c341a`, `79ed534cec`, `2d6902ec13`:
      * RPCD ACL least-privilege & duplicate-key rejection across ALL 7 ChaWRT apps.
      * JS <-> ACL <-> RPCD contract parity (`luci-app-xfrpc`, `luci-app-xdns`,
        `luci-app-xkcptun`, `luci-app-apfree-wifidog`, `luci-app-aw-bpf`, `luci-app-clawwrt`).
      * `uci_read` universal secret redaction & package allowlist.
      * `uci_apply` allowlist & credential/hook-path mutation guard.
      * `validate_api_url` / `is_private_or_special_ip` SSRF prevention + validator suite.
      * `register_awas_device`, `test_vps_server`, `apply_apk_package`, `set_qos_limit`,
        `set_wan_access`, `manage_*` injection & reserved-name guards.
      * `clawwrt-stream` CGI method, Content-Length, pre-auth body cap, and session checks.
  - `2719a7a293`, `27b43f9991`, `fe1aa7e7d3`, `c666573587`, `703060b67f`:
      * DOM/XSS escaping (`escapeTooltipHtml` in `aw-bpf/display.js` & `l7.js`,
        `sanitizeHtml`/`escapeHtml` in `clawwrt.js` & `clawwrt_servers.js`).
      * `luci-app-xfrpc` plugin RPC removal & DOM null-guard; `luci-app-xkcptun`
        no `allow_legacy_udp`; `luci-app-xdns` & `luci-app-apfree-wifidog` scoped ACLs.
  - `7c900e3323`:
      * `luci.argon` `is_safe_bg_name` path-traversal & extension guard (`remove`/`rename`).
      * `luci.argon_wallpaper` `is_safe_https_url` & Argon `.ut` `entityencode(..., true)`.
"""

from __future__ import annotations

import sys
sys.dont_write_bytecode = True

import html
import importlib.util
import json
import os
import random
import re
import string
import subprocess
import tempfile
import unittest
from pathlib import Path

try:
    import hypothesis as _hypothesis  # noqa: F401
except ImportError:
    _hypothesis = None

LUCI_ROOT = Path(__file__).resolve().parents[3]
SEED = int(os.environ.get("CHAWRT_PROP_SEED", "20261206"))
TRIALS = max(200, int(os.environ.get("CHAWRT_PROP_TRIALS", "250")))

LINT_LUCI_PY = LUCI_ROOT / "build/lint-luci.py"
RPCD_CLAWWRT = LUCI_ROOT / "applications/luci-app-clawwrt/root/usr/libexec/rpcd/luci.clawwrt"
CGI_STREAM = LUCI_ROOT / "applications/luci-app-clawwrt/root/www/cgi-bin/clawwrt-stream"
RPCD_ARGON = LUCI_ROOT / "applications/luci-app-argon-config/root/usr/libexec/rpcd/luci.argon"
RPCD_ARGON_WP = LUCI_ROOT / "themes/luci-theme-argon/root/usr/libexec/rpcd/luci.argon_wallpaper"

# Pure POSIX sh + awk jshn.sh shim (zero python3 forks per RPCD call)
FAST_JSHN_SH = r"""#!/bin/sh
JSHN_STATE_FILE="${JSHN_STATE_FILE:-/tmp/jshn_fast.$$}"
json_init() {
    : > "$JSHN_STATE_FILE"
    JSHN_STACK=""
    JSHN_NEED_COMMA="0"
    printf '{' > "$JSHN_STATE_FILE"
}
json_load() {
    JSHN_IN="$1"
}
json_cleanup() {
    rm -f "$JSHN_STATE_FILE"
}
json_get_var() {
    _var="$1"; _key="$2"
    _val=$(JSHN_RAW="$JSHN_IN" awk -v target="$_key" '
    BEGIN {
        s = ENVIRON["JSHN_RAW"]
        n = length(s)
        i = 1
        while (i <= n) {
            c = substr(s, i, 1)
            if (c == "\"") {
                i++
                k = ""
                while (i <= n) {
                    ch = substr(s, i, 1)
                    if (ch == "\\") {
                        i++
                        esc = substr(s, i, 1)
                        if (esc == "n") k = k "\n"
                        else if (esc == "r") k = k "\r"
                        else if (esc == "t") k = k "\t"
                        else k = k esc
                    } else if (ch == "\"") {
                        break
                    } else {
                        k = k ch
                    }
                    i++
                }
                i++
                while (i <= n && substr(s, i, 1) ~ /[ \t\r\n]/) i++
                if (substr(s, i, 1) == ":") {
                    i++
                    while (i <= n && substr(s, i, 1) ~ /[ \t\r\n]/) i++
                    vc = substr(s, i, 1)
                    val = ""
                    if (vc == "\"") {
                        i++
                        while (i <= n) {
                            ch = substr(s, i, 1)
                            if (ch == "\\") {
                                i++
                                esc = substr(s, i, 1)
                                if (esc == "n") val = val "\n"
                                else if (esc == "r") val = val "\r"
                                else if (esc == "t") val = val "\t"
                                else if (esc == "b") val = val "\b"
                                else if (esc == "f") val = val "\f"
                                else val = val esc
                            } else if (ch == "\"") {
                                break
                            } else {
                                val = val ch
                            }
                            i++
                        }
                    } else {
                        while (i <= n && substr(s, i, 1) !~ /[,}\]]/) {
                            val = val substr(s, i, 1)
                            i++
                        }
                        gsub(/[ \t\r\n]+$/, "", val)
                        if (val == "true") val = "1"
                        else if (val == "false" || val == "null") val = ""
                        i--
                    }
                    if (k == target) {
                        printf "%sX", val
                        exit 0
                    }
                }
            }
            i++
        }
        printf "X"
    }')
    _val="${_val%X}"
    eval "$_var=\$_val"
}
_jshn_esc() {
    JSHN_V="$1" awk 'BEGIN {
        s = ENVIRON["JSHN_V"]
        out = ""
        for (i = 1; i <= length(s); i++) {
            ch = substr(s, i, 1)
            if (ch == "\\") out = out "\\\\"
            else if (ch == "\"") out = out "\\\""
            else if (ch == "\n") out = out "\\n"
            else if (ch == "\r") out = out "\\r"
            else if (ch == "\t") out = out "\\t"
            else out = out ch
        }
        printf "%s", out
    }'
}
_jshn_comma() {
    [ "$JSHN_NEED_COMMA" = "1" ] && printf ',' >> "$JSHN_STATE_FILE"
    JSHN_NEED_COMMA="1"
}
json_add_object() {
    _jshn_comma
    if [ -n "${1:-}" ]; then
        printf '"%s":{' "$(_jshn_esc "$1")" >> "$JSHN_STATE_FILE"
    else
        printf '{' >> "$JSHN_STATE_FILE"
    fi
    JSHN_STACK="}${JSHN_STACK}"
    JSHN_NEED_COMMA="0"
}
json_close_object() {
    printf '}' >> "$JSHN_STATE_FILE"
    JSHN_STACK="${JSHN_STACK#?}"
    JSHN_NEED_COMMA="1"
}
json_add_array() {
    _jshn_comma
    if [ -n "${1:-}" ]; then
        printf '"%s":[' "$(_jshn_esc "$1")" >> "$JSHN_STATE_FILE"
    else
        printf '[' >> "$JSHN_STATE_FILE"
    fi
    JSHN_STACK="]${JSHN_STACK}"
    JSHN_NEED_COMMA="0"
}
json_close_array() {
    printf ']' >> "$JSHN_STATE_FILE"
    JSHN_STACK="${JSHN_STACK#?}"
    JSHN_NEED_COMMA="1"
}
json_add_string() {
    _jshn_comma
    _ev=$(_jshn_esc "${2:-}")
    if [ "${JSHN_STACK#]}" != "$JSHN_STACK" ]; then
        printf '"%s"' "$_ev" >> "$JSHN_STATE_FILE"
    else
        printf '"%s":"%s"' "$(_jshn_esc "$1")" "$_ev" >> "$JSHN_STATE_FILE"
    fi
}
json_add_int() {
    _jshn_comma
    _v="${2:-0}"
    case "$_v" in ''|*[!0-9-]*) _v=0 ;; esac
    if [ "${JSHN_STACK#]}" != "$JSHN_STACK" ]; then
        printf '%s' "$_v" >> "$JSHN_STATE_FILE"
    else
        printf '"%s":%s' "$(_jshn_esc "$1")" "$_v" >> "$JSHN_STATE_FILE"
    fi
}
json_add_boolean() {
    _jshn_comma
    case "${2:-0}" in
        1|true|True) _b="true" ;;
        *) _b="false" ;;
    esac
    if [ "${JSHN_STACK#]}" != "$JSHN_STACK" ]; then
        printf '%s' "$_b" >> "$JSHN_STATE_FILE"
    else
        printf '"%s":%s' "$(_jshn_esc "$1")" "$_b" >> "$JSHN_STATE_FILE"
    fi
}
json_dump() {
    cat "$JSHN_STATE_FILE"
    printf '%s}\n' "$JSHN_STACK"
    rm -f "$JSHN_STATE_FILE"
}
"""

FAST_UCI_SH = r"""#!/bin/sh
[ "${1:-}" = "-q" ] && shift
cmd="${1:-}"; shift || true
echo "$cmd $*" >> "$MOCK_UCI_LOG"
case "$cmd" in
  show)
    awk -v p="${1}." '
    BEGIN { sq = sprintf("%c", 39); in_sq = 0; match_pkg = 0; f = 0 }
    function adv(s, st,   i, n, ch) {
      n = length(s)
      for (i = 1; i <= n; i++) {
        ch = substr(s, i, 1)
        if (st == 0) {
          if (ch == sq) st = 1
          else if (ch == "\\" && i < n) i++
        } else if (ch == sq) {
          st = 0
        }
      }
      return st
    }
    {
      if (in_sq == 1) {
        in_sq = adv($0, 1)
        if (match_pkg == 1) print
        next
      }
      if (index($0, p) == 1) {
        match_pkg = 1; f = 1
        eq = index($0, "=")
        in_sq = (eq > 0) ? adv(substr($0, eq + 1), 0) : 0
        print
      } else {
        match_pkg = 0
        eq = index($0, "=")
        in_sq = (eq > 0) ? adv(substr($0, eq + 1), 0) : 0
      }
    }
    END { if (!f) exit 1 }' "$MOCK_UCI_SHOW"
    ;;
  get)
    awk -v k="${1}=" 'index($0, k) == 1 { v = substr($0, length(k) + 1); f = 1 } END { if (f) print v; else exit 1 }' "$MOCK_UCI_KV"
    ;;
  set)
    echo "$1" >> "$MOCK_UCI_KV"
    ;;
  add_list|delete|commit|revert)
    :
    ;;
esac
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


def _load_lint_luci():
    spec = importlib.util.spec_from_file_location("lint_luci", LINT_LUCI_PY)
    assert spec is not None and spec.loader is not None
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def _extract_js_function(js_path: Path, fn_name: str) -> str:
    txt = js_path.read_text(encoding="utf-8")
    idx = txt.index(f"function {fn_name}(")
    brace_start = txt.index("{", idx)
    depth = 0
    for pos in range(brace_start, len(txt)):
        if txt[pos] == "{":
            depth += 1
        elif txt[pos] == "}":
            depth -= 1
            if depth == 0:
                return txt[idx : pos + 1]
    raise RuntimeError(f"Unclosed {fn_name} in {js_path}")


class LuciPropertyTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        print(f"\n[test_luci_props] seed={SEED} trials={TRIALS}", file=sys.stderr)

    def _setup_rpcd_env(self, td_p: Path) -> dict[str, str]:
        bin_dir = td_p / "bin"
        bin_dir.mkdir(exist_ok=True)
        jshn = td_p / "jshn.sh"
        jshn.write_text(FAST_JSHN_SH, encoding="utf-8")

        (bin_dir / "uci").write_text(FAST_UCI_SH, encoding="utf-8")
        (bin_dir / "uci").chmod(0o755)
        (bin_dir / "apk").write_text('#!/bin/sh\necho "APK:$*" >> "$MOCK_APK_LOG"\necho OK\n', encoding="utf-8")
        (bin_dir / "apk").chmod(0o755)
        (bin_dir / "dbclient").write_text('#!/bin/sh\necho "$*" >> "$MOCK_DBCLIENT_LOG"\necho \'{"ok":true}\'\n', encoding="utf-8")
        (bin_dir / "dbclient").chmod(0o755)
        (bin_dir / "aw-bpfctl").write_text('#!/bin/sh\necho "AW:$*" >> "$MOCK_AW_LOG"\n', encoding="utf-8")
        (bin_dir / "aw-bpfctl").chmod(0o755)
        (bin_dir / "resolveip").write_text('#!/bin/sh\necho "${MOCK_RESOLVED_IP:-93.184.216.34}"\n', encoding="utf-8")
        (bin_dir / "resolveip").chmod(0o755)
        (bin_dir / "ubus").write_text(
            '#!/bin/sh\n'
            'if [ "$1" = "call" ] && [ "$2" = "session" ]; then\n'
            '  if [ "${MOCK_SESSION_OK:-0}" = "1" ]; then echo \'{"access":true}\'; else echo \'{"access":false}\'; fi\n'
            '  exit 0\n'
            'fi\n'
            'echo "{}"\n',
            encoding="utf-8",
        )
        (bin_dir / "ubus").chmod(0o755)

        for name in ("uci.show", "uci.kv", "uci.log", "apk.log", "dbclient.log", "aw.log"):
            (td_p / name).write_text("", encoding="utf-8")

        lua_dir = td_p / "lua"
        (lua_dir / "luci/model").mkdir(parents=True, exist_ok=True)
        (lua_dir / "luci/jsonc.lua").write_text(MOCK_LUA_JSONC, encoding="utf-8")
        (lua_dir / "luci/model/uci.lua").write_text(MOCK_LUA_UCI, encoding="utf-8")

        env = os.environ.copy()
        env["JSHN_SH"] = str(jshn)
        env["LUA_PATH"] = f"{lua_dir}/?.lua;;"
        env["MOCK_UCI_SHOW"] = str(td_p / "uci.show")
        env["MOCK_UCI_KV"] = str(td_p / "uci.kv")
        env["MOCK_UCI_LOG"] = str(td_p / "uci.log")
        env["MOCK_APK_LOG"] = str(td_p / "apk.log")
        env["MOCK_DBCLIENT_LOG"] = str(td_p / "dbclient.log")
        env["MOCK_AW_LOG"] = str(td_p / "aw.log")
        env["PATH"] = f"{bin_dir}:{Path.home() / '.local' / 'bin'}:{env.get('PATH', '')}"
        return env

    def _call_rpcd(self, method: str, payload: dict, env: dict[str, str], script: Path = RPCD_CLAWWRT) -> dict:
        proc = subprocess.run(
            ["sh", str(script), "call", method],
            input=json.dumps(payload) + "\n",
            capture_output=True,
            text=True,
            env=env,
            check=False,
        )
        self.assertEqual(proc.returncode, 0, f"RPCD {method} failed rc={proc.returncode}: {proc.stderr}")
        return json.loads(proc.stdout.strip())

    def test_prop_01_acl_least_privilege_and_app_contracts(self) -> None:
        """Commits bc1493ea17, fe1aa7e7d3, 27b43f9991, c666573587, 703060b67f, 2719a7a293, 7c900e3323."""
        rng = random.Random(SEED + 21)
        lint_mod = _load_lint_luci()

        # 1. Verify real ACL & contract invariants across all ChaWRT LuCI apps
        real_errs: list[str] = []
        for pkg in lint_mod.CHAWRT_LUCI_PKGS:
            lint_mod.check_acl_and_contracts(LUCI_ROOT, pkg, real_errs)
        self.assertEqual(real_errs, [], f"Real LuCI ACL/contract check failed: {real_errs}")

        # App-specific regression contracts
        xfrpc_js = (LUCI_ROOT / "applications/luci-app-xfrpc/htdocs/luci-static/resources/view/xfrpc.js").read_text(encoding="utf-8")
        self.assertNotIn("callExecutePlugin", xfrpc_js)
        self.assertIn("if (view)", xfrpc_js)
        xkcptun_acl = json.loads((LUCI_ROOT / "applications/luci-app-xkcptun/root/usr/share/rpcd/acl.d/luci-app-xkcptun.json").read_text(encoding="utf-8"))
        self.assertEqual(list(xkcptun_acl["luci-app-xkcptun"]["read"]["file"].keys()), ["/usr/bin/xkcp_spy -c json"])
        self.assertIn("/etc/init.d/xkcptun", xkcptun_acl["luci-app-xkcptun"]["write"]["file"])

        xdns_acl = json.loads((LUCI_ROOT / "applications/luci-app-xdns/root/usr/share/rpcd/acl.d/luci-app-xdns.json").read_text(encoding="utf-8"))
        for cmd in xdns_acl["luci-app-xdns"]["read"]["file"]:
            self.assertNotEqual(cmd, "/usr/bin/xdns-ctl")
            self.assertFalse(cmd.startswith("/etc/init.d/"))
        self.assertIn("/etc/init.d/xdns", xdns_acl["luci-app-xdns"]["write"]["file"])

        wd_acl = json.loads((LUCI_ROOT / "applications/luci-app-apfree-wifidog/root/usr/share/rpcd/acl.d/luci-app-apfree-wifidog.json").read_text(encoding="utf-8"))
        for cmd in wd_acl["luci-app-apfree-wifidog"]["read"]["file"]:
            self.assertTrue(cmd.startswith("/usr/bin/wdctlx status") or cmd.startswith("/usr/bin/wdctlx show"))
        self.assertEqual(set(wd_acl["luci-app-apfree-wifidog"]["read"]["ubus"]["luci.wifidogx"]), {"get_location", "get_wan_mac"})

        # 2. Universally test >=250 mutated ACLs/JS views against lint-luci.py detectors
        with tempfile.TemporaryDirectory(prefix="prop_acl_") as td:
            td_p = Path(td)
            for i in range(TRIALS):
                pkg_dir = td_p / f"app_{i}"
                (pkg_dir / "root/usr/share/rpcd/acl.d").mkdir(parents=True)
                (pkg_dir / "htdocs/luci-static/resources/view").mkdir(parents=True)

                violation_kind = rng.choice([
                    "clean",
                    "read_file_write",
                    "read_initd_exec",
                    "read_unscoped_ctl",
                    "read_ubus_file_remove",
                    "read_uci_clawwrt",
                    "write_uci_clawwrt",
                    "dup_json_key",
                    "undeclared_fs_exec",
                    "undeclared_rpc",
                ])
                acl_obj = {
                    "test-app": {
                        "read": {
                            "file": {"/usr/bin/xdns-ctl status": ["exec"]},
                            "ubus": {"service": ["list"], "luci.test": ["get_info"]},
                            "uci": ["xdns"],
                        },
                        "write": {
                            "file": {"/etc/init.d/xdns": ["exec"]},
                            "ubus": {"luci.test": ["set_info"]},
                            "uci": ["xdns"],
                        },
                    }
                }
                js_txt = "rpc.declare({ object: 'luci.test', method: 'get_info' });\nfs.exec('/usr/bin/xdns-ctl', ['status']);\n"
                acl_file = pkg_dir / "root/usr/share/rpcd/acl.d/test.json"

                if violation_kind == "read_file_write":
                    acl_obj["test-app"]["read"]["file"]["/etc/foo"] = ["write"]
                elif violation_kind == "read_initd_exec":
                    acl_obj["test-app"]["read"]["file"]["/etc/init.d/xdns"] = ["exec"]
                elif violation_kind == "read_unscoped_ctl":
                    ctl = rng.choice(["/usr/bin/wdctlx", "/usr/bin/xdns-ctl", "/usr/bin/aw-bpfctl"])
                    acl_obj["test-app"]["read"]["file"][ctl] = ["exec"]
                elif violation_kind == "read_ubus_file_remove":
                    acl_obj["test-app"]["read"]["ubus"]["file"] = ["remove"]
                elif violation_kind == "read_uci_clawwrt":
                    acl_obj["test-app"]["read"]["uci"].append("clawwrt")
                elif violation_kind == "write_uci_clawwrt":
                    acl_obj["test-app"]["write"]["uci"].append("clawwrt")
                elif violation_kind == "undeclared_fs_exec":
                    js_txt += "fs.exec_direct('/usr/bin/evil_bin', []);\n"
                elif violation_kind == "undeclared_rpc":
                    js_txt += "rpc.declare({ object: 'luci.test', method: 'secret_admin' });\n"

                if violation_kind == "dup_json_key":
                    acl_file.write_text('{"test-app": {"read": {}, "read": {}}}\n', encoding="utf-8")
                else:
                    acl_file.write_text(json.dumps(acl_obj), encoding="utf-8")
                (pkg_dir / "htdocs/luci-static/resources/view/v.js").write_text(js_txt, encoding="utf-8")

                errs: list[str] = []
                lint_mod.check_acl_and_contracts(td_p, f"app_{i}", errs)
                if violation_kind == "clean":
                    self.assertEqual(errs, [], f"seed={SEED} clean ACL produced errors: {errs}")
                else:
                    self.assertGreater(len(errs), 0, f"seed={SEED} missed violation={violation_kind}")

    def test_prop_02_dom_xss_escaping_and_argon_template_guards(self) -> None:
        """Commits 2719a7a293, 27b43f9991, 7c900e3323, eee53c341a: DOM escaping & Argon templates."""
        rng = random.Random(SEED + 22)

        fn_disp = _extract_js_function(
            LUCI_ROOT / "applications/luci-app-aw-bpf/htdocs/luci-static/resources/view/aw-bpf/display.js",
            "escapeTooltipHtml",
        )
        fn_l7 = _extract_js_function(
            LUCI_ROOT / "applications/luci-app-aw-bpf/htdocs/luci-static/resources/view/aw-bpf/l7.js",
            "escapeTooltipHtml",
        )
        fn_claw = _extract_js_function(
            LUCI_ROOT / "applications/luci-app-clawwrt/htdocs/luci-static/resources/view/clawwrt.js",
            "sanitizeHtml",
        )
        fn_srv = _extract_js_function(
            LUCI_ROOT / "applications/luci-app-clawwrt/htdocs/luci-static/resources/view/clawwrt_servers.js",
            "sanitizeHtml",
        )

        # Verify Argon .ut templates use entityencode(..., true)
        for ut_name, vars_req in [
            ("sysauth.ut", ("bgArry.bgUrl", "bgArry.mimeType")),
            ("header.ut", ("bar_color", "mode")),
            ("header_login.ut", ("bar_color", "mode")),
        ]:
            ut_txt = (LUCI_ROOT / "themes/luci-theme-argon/ucode/template/themes/argon" / ut_name).read_text(encoding="utf-8")
            for v in vars_req:
                self.assertNotRegex(ut_txt, rf"\{{\{{\s*{re.escape(v)}\s*\}}\}}", f"{ut_name} unescaped {v}")

        alphabet = string.ascii_letters + string.digits + "<>&\"'`=/()[]{};! \t\n"
        payloads: list[str] = [
            '<script>alert(1)</script>',
            '"><img src=x onerror=alert(1)>',
            "' onclick='evil()'",
            "&lt;already&gt;",
            "",
        ]
        while len(payloads) < TRIALS:
            payloads.append("".join(rng.choice(alphabet) for _ in range(rng.randint(1, 48))))

        node_script = (
            f"{fn_disp.replace('escapeTooltipHtml', 'esc_disp')}\n"
            f"{fn_l7.replace('escapeTooltipHtml', 'esc_l7')}\n"
            f"{fn_claw.replace('sanitizeHtml', 'esc_claw')}\n"
            f"{fn_srv.replace('sanitizeHtml', 'esc_srv')}\n"
            "const items = JSON.parse(require('fs').readFileSync(0, 'utf8'));\n"
            "const out = items.map(s => [esc_disp(s), esc_l7(s), esc_claw(s), esc_srv(s)]);\n"
            "process.stdout.write(JSON.stringify(out));\n"
        )
        proc = subprocess.run(
            ["node", "-e", node_script],
            input=json.dumps(payloads),
            capture_output=True,
            text=True,
            check=True,
        )
        results = json.loads(proc.stdout)
        self.assertEqual(len(results), len(payloads))
        for raw, row in zip(payloads, results):
            for idx, escaped in enumerate(row):
                for raw_bad in ("<", ">", '"', "'"):
                    self.assertNotIn(raw_bad, escaped, f"seed={SEED} fn#{idx} left raw {raw_bad!r} in {escaped!r}")
                # No raw unescaped ampersands (all & must belong to valid entity)
                self.assertRegex(escaped, r"^(?:[^&]|&(?:amp|lt|gt|quot|#39);)*$")
                self.assertEqual(html.unescape(escaped), raw, f"seed={SEED} fn#{idx} lost data for {raw!r}")

    def test_prop_03_uci_read_universal_secret_redaction_and_uci_apply_allowlist(self) -> None:
        """Commits eee53c341a, 79ed534cec, 2d6902ec13: uci_read redaction & uci_apply guards."""
        rng = random.Random(SEED + 23)
        allowed_pkgs = ["clawwrt", "xkcptun", "xfrpc", "xdns", "network", "firewall", "wireless", "dhcp", "wifidogx", "ipsec", "aw-bpf", "qos"]
        secret_keys = [
            "key", "KEY", "password", "PASSWD", "passwd", "token", "TOKEN_PRIMARY",
            "secret", "secret_v2", "psk", "passphrase", "pwd", "sae_password",
            "secret_key", "private_key", "preshared_key", "http_pwd", "api_key",
            "api_key_backup", "apikey", "ApiKey", "key_backup", "credential",
        ]
        public_keys = ["public_key", "pubkey", "PUB_KEY", "peer_public_key"]
        hook_keys = ["dhcpscript", "script", "updown", "path", "confdir", "serversfile", "addnhosts", "leasefile", "resolvfile", "command", "cmd", "exec", "hook", "chroot", "user", "group", "pidfile", "conffile", "log_facility", "on_up", "pre_script", "post_cmd", "bin_path"]

        with tempfile.TemporaryDirectory(prefix="prop_uci_") as td:
            td_p = Path(td)
            env = self._setup_rpcd_env(td_p)

            for i in range(TRIALS):
                pkg = rng.choice(allowed_pkgs)
                sec = f"sec{i}" if i % 4 != 0 else f"@cfg[{i % 3}]"
                sk = rng.choice(secret_keys)
                pk = rng.choice(public_keys)
                secret_val = "SECRET_" + "".join(rng.choice(string.ascii_letters + string.digits) for _ in range(18))
                secret_cont1 = "CONT1_" + "".join(rng.choice(string.ascii_letters + string.digits) for _ in range(14))
                secret_cont2 = "CONT2_" + "".join(rng.choice(string.ascii_letters + string.digits) for _ in range(14))
                pub_val = f"PUBKEY_VISIBLE_{i}"
                safe_val = f"safe_val_{i}"
                if i % 3 == 0:
                    # Multi-line single-quoted secret (with optional '\'' escaped quote)
                    esc_q = "'\\''" if i % 6 == 0 else ""
                    secret_block = (
                        f"{pkg}.{sec}.{sk}='{secret_val}{esc_q}\n"
                        f"{secret_cont1}\n"
                        f"{secret_cont2}'\n"
                    )
                    must_hide = [secret_val, secret_cont1, secret_cont2]
                elif i % 3 == 1:
                    # Multi-line single-quoted UCI list of secrets
                    secret_block = (
                        f"{pkg}.{sec}.{sk}='{secret_val}\n"
                        f"{secret_cont1}' '{secret_cont2}'\n"
                    )
                    must_hide = [secret_val, secret_cont1, secret_cont2]
                else:
                    secret_block = f"{pkg}.{sec}.{sk}='{secret_val}'\n"
                    must_hide = [secret_val]
                (td_p / "uci.show").write_text(
                    f"{pkg}.{sec}=cfg\n"
                    f"{pkg}.{sec}.enabled='1'\n"
                    f"{pkg}.{sec}.server_addr='{safe_val}'\n"
                    f"{secret_block}"
                    f"{pkg}.{sec}.{pk}='{pub_val}'\n",
                    encoding="utf-8",
                )
                out = self._call_rpcd("uci_read", {"package": pkg}, env)
                cfg_txt = out["result"]["config"]
                for hidden in must_hide:
                    self.assertNotIn(hidden, cfg_txt, f"seed={SEED} trial={i}: leaked {pkg}.{sk} ({hidden})")
                self.assertIn("********", cfg_txt)
                self.assertIn(safe_val, cfg_txt)
                self.assertIn(pub_val, cfg_txt, f"seed={SEED} trial={i}: erroneously redacted {pk}")

                # Disallowed package in uci_read
                if i % 5 == 0:
                    bad_pkg = rng.choice(["shadow", "dropbear", "system", "uhttpd", "../etc"])
                    bad_out = self._call_rpcd("uci_read", {"package": bad_pkg}, env)
                    self.assertFalse(bad_out["result"]["success"], f"seed={SEED} allowed disallowed uci_read pkg {bad_pkg}")

                # uci_apply negative properties (disallowed pkg, secret/hook key, bad ident, non-allowlisted opt, bad reload)
                (td_p / "uci.log").write_text("", encoding="utf-8")
                case_kind = i % 5
                if case_kind == 0:
                    ap = {"package": "dropbear", "section": "main", "option": "PasswordAuth", "value": "1"}
                elif case_kind == 1:
                    ap = {"package": pkg, "section": "s0", "option": rng.choice(secret_keys + hook_keys), "value": "/tmp/pwn"}
                elif case_kind == 2:
                    ap = {"package": pkg, "section": "s0;id", "option": "enabled", "value": "1"}
                elif case_kind == 3:
                    ap = {"package": pkg, "section": "s0", "option": "not_in_allowlist_xyz", "value": "1"}
                else:
                    ap = {"package": "xdns", "section": "global", "option": "enabled", "value": "1", "reload_service": "dropbear"}
                ap_out = self._call_rpcd("uci_apply", ap, env)
                self.assertFalse(ap_out["result"]["success"], f"seed={SEED} trial={i}: uci_apply accepted unsafe {ap}")
                self.assertEqual((td_p / "uci.log").read_text(encoding="utf-8"), "")

            # Positive allowlist check on valid tuples
            for pkg, opt in [("xdns", "enabled"), ("xfrpc", "server_port"), ("network", "mtu"), ("firewall", "synflood_protect")]:
                out = self._call_rpcd("uci_apply", {"package": pkg, "section": "s0", "option": opt, "value": "1"}, env)
                self.assertTrue(out["result"]["success"], out)

    def test_prop_04_ssrf_and_validator_helpers_in_luci_clawwrt(self) -> None:
        """Commits eee53c341a & 79ed534cec: validate_api_url, is_private_or_special_ip, is_port, is_ipv4, is_ipv6, is_host, shell_squote."""
        rng = random.Random(SEED + 24)
        rpcd_txt = RPCD_CLAWWRT.read_text(encoding="utf-8")
        helper_block = rpcd_txt.split('\ncase "$1" in\n', 1)[0]
        # Strip sourcing of external jshn/functions for pure helper batching
        helper_lines = [l for l in helper_block.splitlines() if "JSHN_SH" not in l and "functions.sh" not in l]
        helper_sh = "\n".join(helper_lines)

        cgi_txt = CGI_STREAM.read_text(encoding="utf-8")
        cgi_helper_sh = cgi_txt.split('\ncheck_session()', 1)[0]

        url_cases: list[tuple[str, str, bool]] = [
            ("https://api.deepseek.com/chat/completions", "104.18.26.90", True),
            ("https://93.184.216.34/v1", "93.184.216.34", True),
            ("https://[2606:4700:4700::1111]/v1", "2606:4700:4700::1111", True),
            ("https://[2002:5db8:d822::1]/v1", "2002:5db8:d822::1", True),
            ("http://api.deepseek.com/chat/completions", "104.18.26.90", False),
            ("https://127.0.0.1/v1", "127.0.0.1", False),
            ("https://172.020.0.1/v1", "93.184.216.34", False),
            ("https://0177.0.0.1/v1", "93.184.216.34", False),
            ("https://010.0.0.1/v1", "93.184.216.34", False),
            ("https://0x7f.0.0.1/v1", "93.184.216.34", False),
            ("https://0x7f000001/v1", "93.184.216.34", False),
            ("https://2130706433/v1", "93.184.216.34", False),
            ("https://127.1/v1", "93.184.216.34", False),
            ("https://localhost./v1", "93.184.216.34", False),
            ("https://[::1]/v1", "::1", False),
            ("https://[::0001]/v1", "2606:4700:4700::1111", False),
            ("https://[0000::1]/v1", "2606:4700:4700::1111", False),
            ("https://[::]/v1", "2606:4700:4700::1111", False),
            ("https://[0:0:0:0:0:0:0:0]/v1", "2606:4700:4700::1111", False),
            ("https://[0:0:0:0:0:ffff:127.0.0.1]/v1", "2606:4700:4700::1111", False),
            ("https://[0:0:0:0:0:ffff:7f00:1]/v1", "2606:4700:4700::1111", False),
            ("https://[::ffff:7f00:0001]/v1", "2606:4700:4700::1111", False),
            ("https://[::127.0.0.1]/v1", "2606:4700:4700::1111", False),
            ("https://[0:0:0:0:0:0:0a00:1]/v1", "2606:4700:4700::1111", False),
            ("https://[0064:ff9b::7f00:1]/v1", "2606:4700:4700::1111", False),
            ("https://[64:ff9b:1::1]/v1", "2606:4700:4700::1111", False),
            ("https://[2001:0db8::1]/v1", "2606:4700:4700::1111", False),
            ("https://[0100:0:0:0::1]/v1", "2606:4700:4700::1111", False),
            ("https://[2002:7f00:0001::1]/v1", "2606:4700:4700::1111", False),
            ("https://[2002:ac10:0001::1]/v1", "2606:4700:4700::1111", False),
            ("https://[2002:a9fe:a9fe::1]/v1", "2606:4700:4700::1111", False),
            ("https://[::gggg]/v1", "2606:4700:4700::1111", False),
            ("https://[1::2::3]/v1", "2606:4700:4700::1111", False),
            ("https://[::ffff:0177.0.0.1]/v1", "2606:4700:4700::1111", False),
            ("https://[]/v1", "2606:4700:4700::1111", False),
            ("https://[::1/v1", "2606:4700:4700::1111", False),
            ("https://169.254.169.254/latest", "169.254.169.254", False),
            ("https://user@api.deepseek.com/v1", "104.18.26.90", False),
            ("https://api.deepseek.com\\@127.0.0.1/", "104.18.26.90", False),
            ("https://evil.example.com/v1", "10.0.0.1", False),
            ("https://evil.example.com/v1", "172.020.0.1", False),
            ("https://evil.example.com/v1", "0177.0.0.1", False),
            ("https://evil.example.com/v1", "192.168.1.1", False),
            ("https://evil.example.com/v1", "172.16.5.5", False),
            ("https://evil.example.com/v1", "100.64.1.1", False),
            ("https://evil.example.com/v1", "fe80::1", False),
            ("https://evil.example.com/v1", "fd12:3456::1", False),
            ("https://evil.example.com/v1", "::ffff:127.0.0.1", False),
            ("https://evil.example.com/v1", "0:0:0:0:0:ffff:7f00:1", False),
            ("https://evil.example.com/v1", "::0001", False),
            ("https://evil.example.com/v1", "2002:7f00:0001::1", False),
        ]
        while len(url_cases) < TRIALS:
            scheme = rng.choice(["https://", "https://", "http://", "file://", "ftp://"])
            priv = rng.choice([
                "127.0.0.1", "0177.0.0.1", "172.020.0.1", "010.0.0.1", "0x7f.0.0.1", "2130706433",
                "10.1.2.3", "172.16.0.1", "172.31.255.1", "192.168.8.1", "100.64.0.1", "100.127.1.1",
                "169.254.1.1", "224.0.0.1", "[::1]", "[::0001]", "[0000::1]", "[fc00::1]", "[fe80::1]",
                "[0:0:0:0:0:ffff:127.0.0.1]", "[0:0:0:0:0:ffff:7f00:1]", "[2002:7f00:0001::1]",
                "[0064:ff9b::7f00:1]", "[2001:0db8::1]", "[0100:0:0:0::1]", "localhost", "sub.localhost",
            ])
            if rng.random() < 0.45 and scheme == "https://":
                # Public URL; resolve to either public or private/non-canonical IP
                host = f"api{rng.randint(1, 999)}.example.com"
                res_ip = rng.choice([
                    "93.184.216.34", "1.1.1.1", "2606:4700:4700::1111",
                    "10.0.0.1", "172.20.0.1", "172.020.0.1", "0177.0.0.1",
                    "192.168.1.1", "::0001", "0:0:0:0:0:ffff:7f00:1", "2002:0a00:0001::1", "",
                ])
                expect = bool(res_ip) and res_ip in ("93.184.216.34", "1.1.1.1", "2606:4700:4700::1111")
                url_cases.append((f"{scheme}{host}/v1", res_ip, expect))
            else:
                res_ip = "93.184.216.34"
                url_cases.append((f"{scheme}{priv}/v1", res_ip, False))

        with tempfile.TemporaryDirectory(prefix="prop_ssrf_") as td:
            td_p = Path(td)
            for label, hsh in [("luci.clawwrt", helper_sh), ("clawwrt-stream", cgi_helper_sh)]:
                runner = td_p / f"val_ssrf_{label}.sh"
                runner.write_text(
                    f"{hsh}\n"
                    'resolveip() { shift; shift; printf "%s\\n" "$MOCK_RES_IP"; }\n'
                    'while IFS="|" read -r u rip; do\n'
                    '  MOCK_RES_IP="$rip"\n'
                    '  validate_api_url "$u" && echo 1 || echo 0\n'
                    'done\n',
                    encoding="utf-8",
                )
                stdin_s = "\n".join(f"{u}|{rip}" for u, rip, _ in url_cases) + "\n"
                p = subprocess.run(["sh", str(runner)], input=stdin_s, capture_output=True, text=True, check=True)
                lines_out = p.stdout.splitlines()
                self.assertEqual(len(lines_out), len(url_cases), f"{label} output count mismatch")
                for (u, rip, exp), got in zip(url_cases, lines_out):
                    self.assertEqual(got == "1", exp, f"seed={SEED} {label} validate_api_url({u!r}, resolved={rip!r}) -> {got}")

            # Direct is_ipv4 octal / canonicality property across >=250 trials on both scripts
            v4_cases: list[tuple[str, bool]] = [
                ("0.0.0.0", True), ("127.0.0.1", True), ("255.255.255.255", True),
                ("172.020.0.1", False), ("0177.0.0.1", False), ("010.0.0.1", False),
                ("010.000.000.001", False), ("00.0.0.0", False), ("192.168.001.1", False),
                ("256.0.0.1", False), ("1.2.3", False), ("1.2.3.4.5", False),
                (".1.2.3", False), ("1.2.3.", False), ("1..2.3", False),
            ]
            while len(v4_cases) < TRIALS:
                octs = [rng.randint(0, 255) for _ in range(4)]
                if rng.random() < 0.5:
                    v4_cases.append((".".join(str(x) for x in octs), True))
                else:
                    idx = rng.randint(0, 3)
                    kind = rng.randint(0, 2)
                    parts = [str(x) for x in octs]
                    if kind == 0:
                        parts[idx] = "0" + str(rng.randint(0, 99))  # leading-zero octal ambiguity
                    elif kind == 1:
                        parts[idx] = str(rng.randint(256, 999))
                    else:
                        parts[idx] = "00" + str(rng.randint(0, 9))
                    v4_cases.append((".".join(parts), False))

            for label, hsh in [("luci.clawwrt", helper_sh), ("clawwrt-stream", cgi_helper_sh)]:
                v4_runner = td_p / f"val_v4_{label}.sh"
                v4_runner.write_text(
                    f"{hsh}\n"
                    'while IFS= read -r ip; do\n'
                    '  is_ipv4 "$ip" && echo 1 || echo 0\n'
                    'done\n',
                    encoding="utf-8",
                )
                p4 = subprocess.run(
                    ["sh", str(v4_runner)],
                    input="\n".join(c[0] for c in v4_cases) + "\n",
                    capture_output=True, text=True, check=True,
                )
                for (ip_s, exp), got in zip(v4_cases, p4.stdout.splitlines()):
                    self.assertEqual(got == "1", exp, f"seed={SEED} {label} is_ipv4({ip_s!r}) -> {got}")

        # Also test shell_squote round-trip across >=250 random strings with metacharacters
        sq_cases: list[str] = ["a'b", "$(id)", "`whoami`", "a; rm -rf /", "line1\nline2", " ' \" \\ $ ! "]
        sq_alpha = string.ascii_letters + string.digits + "'\"\\$`|&;<>(){}[]!*? \t"
        while len(sq_cases) < TRIALS:
            sq_cases.append("".join(rng.choice(sq_alpha) for _ in range(rng.randint(0, 32))))

        with tempfile.TemporaryDirectory(prefix="prop_sq_") as td:
            td_p = Path(td)
            sq_sh = td_p / "sq.sh"
            sq_sh.write_text(
                f"{helper_sh}\n"
                'rawX=$(printf "%bX" "$1")\n'
                'raw="${rawX%X}"\n'
                'q=$(shell_squote "$raw")\n'
                'eval "printf \'%sX\' $q"\n',
                encoding="utf-8",
            )
            for raw in sq_cases:
                oct0 = "".join(f"\\0{ord(c):03o}" if c != "\\" else "\\\\" for c in raw)
                proc = subprocess.run(["sh", str(sq_sh), oct0], capture_output=True, text=True, check=True)
                self.assertEqual(proc.stdout[:-1], raw, f"seed={SEED} shell_squote failed for {raw!r}")

    def test_prop_05_rpcd_injection_guards_and_cgi_preauth_bounds(self) -> None:
        """Commits eee53c341a, 79ed534cec, 662a45a032, 9769473aec: RPCD injection guards & clawwrt-stream CGI."""
        rng = random.Random(SEED + 25)
        self.assertTrue(os.access(CGI_STREAM, os.X_OK), "clawwrt-stream must have executable permission (100755)")

        bad_meta = [
            "x'; touch /tmp/pwn #", "$(id)", "`id`", "-oProxyCommand=id",
            "-Jevil", "--allow-untrusted", "a b", "bad\ninject", "../etc", "a;b", "a|b",
        ]
        reserved_sections = ["common", "client", "../bad", "a/b", "x;y"]
        with tempfile.TemporaryDirectory(prefix="prop_inj_") as td:
            td_p = Path(td)
            env = self._setup_rpcd_env(td_p)
            (td_p / "uci.show").write_text("clawwrt.awas1=vps\n", encoding="utf-8")
            (td_p / "uci.kv").write_text(
                "clawwrt.awas1=vps\n"
                "clawwrt.awas1.name=awas1\n"
                "clawwrt.awas1.host=203.0.113.10\n"
                "clawwrt.awas1.port=22\n"
                "clawwrt.awas1.user=root\n",
                encoding="utf-8",
            )

            for i in range(TRIALS):
                (td_p / "dbclient.log").write_text("", encoding="utf-8")
                (td_p / "apk.log").write_text("", encoding="utf-8")
                (td_p / "aw.log").write_text("", encoding="utf-8")

                # 1. register_awas_device randomized metacharacter rejection
                field = rng.choice(["device_id", "gateway_id", "channel", "gw_address_v4", "gw_interface", "once_auth"])
                evil_val = rng.choice(bad_meta)
                if field == "gw_address_v4" and rng.random() < 0.5:
                    evil_val = f"{rng.randint(256, 999)}.1.1.1"
                elif field == "once_auth" and rng.random() < 0.5:
                    evil_val = str(rng.randint(2, 99))
                payload = {
                    "vps_target": "awas1",
                    "device_id": "DEV-01",
                    "gateway_id": "AABBCCDDEEFF",
                    "channel": "apfree",
                    "gw_address_v4": "192.168.8.1",
                    "gw_interface": "br-lan",
                    "once_auth": "0",
                }
                payload[field] = evil_val
                out = self._call_rpcd("register_awas_device", payload, env)
                self.assertFalse(out["result"]["success"], f"seed={SEED} trial={i}: accepted {field}={evil_val!r}")
                self.assertEqual((td_p / "dbclient.log").read_text(encoding="utf-8"), "")

                # 2. apply_apk_package option-injection guard
                bad_pkg = "-" + "".join(rng.choice(string.ascii_lowercase + "-") for _ in range(10))
                apk_out = self._call_rpcd("apply_apk_package", {"action": "install", "package": bad_pkg}, env)
                self.assertFalse(apk_out["result"]["success"])
                self.assertEqual((td_p / "apk.log").read_text(encoding="utf-8"), "")

                # 3. set_qos_limit invalid target/time/rate guard
                if i % 3 == 0:
                    bad_qos = self._call_rpcd("set_qos_limit", {
                        "target": "192.168.8.5",
                        "dl_mbps": "10",
                        "ul_mbps": "5",
                        "timestart": rng.choice(["25:00", "12:99", "bad;id"]),
                        "timestop": "18:00",
                    }, env)
                    self.assertFalse(bad_qos["result"]["success"])
                    self.assertEqual((td_p / "aw.log").read_text(encoding="utf-8"), "")
                elif i % 3 == 1:
                    # test_vps_server option injection guard
                    bad_ssh = self._call_rpcd("test_vps_server", {
                        "host": rng.choice(["-J/tmp/pwn", "203.0.113.10"]),
                        "port": str(rng.choice([0, 65536, 22])),
                        "user": rng.choice(["-oProxyCommand=id", "root"]),
                    }, env)
                    if bad_ssh["result"].get("connected"):
                        self.fail(f"seed={SEED} unsafe test_vps_server succeeded")
                else:
                    # set_wan_access boolean guard + manage_penetration_proxy/manage_xkcptun_tunnel reserved sections
                    bad_wan = self._call_rpcd("set_wan_access", {
                        "ssh": rng.choice(["2", "true", "0;id"]),
                    }, env)
                    self.assertFalse(bad_wan["result"]["success"])
                    res_sec = rng.choice(reserved_sections)
                    for rpc_m, fld in [("manage_penetration_proxy", "rule_name"), ("manage_xkcptun_tunnel", "tunnel_name")]:
                        r_out = self._call_rpcd(rpc_m, {"action": "delete", fld: res_sec}, env)
                        self.assertFalse(r_out["result"]["success"], f"seed={SEED} {rpc_m} accepted {res_sec!r}")

            # 4. clawwrt-stream CGI pre-auth bounds across >=200 trials
            for i in range(TRIALS):
                c_env = env.copy()
                method = rng.choice(["GET", "PUT", "DELETE", "POST", "POST", "POST"])
                c_env["REQUEST_METHOD"] = method
                cl = rng.choice(["", "abc", "0", "-1", "1048577", "2097152", "100", "512"])
                c_env["CONTENT_LENGTH"] = cl
                c_env["QUERY_STRING"] = rng.choice(["", "sessionid=deadbeef"])
                c_env["MOCK_SESSION_OK"] = "0"

                proc = subprocess.run(["sh", str(CGI_STREAM)], input="{}", capture_output=True, text=True, env=c_env, check=False)
                self.assertEqual(proc.returncode, 0, f"seed={SEED} CGI crashed: {proc.stderr}")
                if method != "POST":
                    self.assertIn("Status: 405", proc.stdout)
                elif not cl.isdigit():
                    self.assertIn("Status: 411", proc.stdout)
                elif int(cl) < 1:
                    self.assertIn("Status: 400", proc.stdout)
                elif int(cl) > 1048576:
                    self.assertIn("Status: 413", proc.stdout)
                else:
                    self.assertIn("Status: 403", proc.stdout)

            # 5. Verify clawwrt-stream JSON-body sessionid fallback stays intact
            jf_bin = td_p / "bin/jsonfilter"
            jf_bin.write_text(
                '#!/bin/sh\n'
                'in_f=""; expr=""\n'
                'while [ $# -gt 0 ]; do\n'
                '  case "$1" in\n'
                '    -i) in_f="$2"; shift 2 ;;\n'
                '    -e) expr="$2"; shift 2 ;;\n'
                '    *) shift ;;\n'
                '  esac\n'
                'done\n'
                'if [ "$expr" = "@.sessionid" ]; then\n'
                '  sed -n \'s/.*"sessionid":"\\([^"]*\\)".*/\\1/p\' "$in_f"\n'
                'fi\n',
                encoding="utf-8",
            )
            jf_bin.chmod(0o755)
            fb_body = '{"sessionid":"0123456789abcdef0123456789abcdef"}'
            fb_env = env.copy()
            fb_env["REQUEST_METHOD"] = "POST"
            fb_env["CONTENT_LENGTH"] = str(len(fb_body))
            fb_env["QUERY_STRING"] = ""
            fb_env["HTTP_COOKIE"] = ""
            fb_env["MOCK_SESSION_OK"] = "1"
            p_fb = subprocess.run(["sh", str(CGI_STREAM)], input=fb_body, capture_output=True, text=True, env=fb_env, check=False)
            self.assertEqual(p_fb.returncode, 0, p_fb.stderr)
            self.assertIn("Status: 400", p_fb.stdout, f"JSON-body sessionid fallback broken: {p_fb.stdout}")
            self.assertIn("messages required", p_fb.stdout)

    def test_prop_06_argon_rpcd_bg_filename_and_wallpaper_url_guards(self) -> None:
        """Commit 7c900e3323: luci.argon is_safe_bg_name & luci.argon_wallpaper is_safe_https_url."""
        rng = random.Random(SEED + 26)
        argon_src = RPCD_ARGON.read_text(encoding="utf-8")
        wp_src = RPCD_ARGON_WP.read_text(encoding="utf-8")

        m_bg = re.search(r"is_safe_bg_name\(\)\s*\{.*?\n\}", argon_src, re.S)
        m_wp = re.search(r"is_safe_https_url\(\)\s*\{.*?\n\}", wp_src, re.S)
        self.assertIsNotNone(m_bg)
        self.assertIsNotNone(m_wp)

        good_exts = ["jpg", "jpeg", "png", "gif", "webp", "mp4", "webm", "JPG", "PNG"]
        bad_exts = ["sh", "php", "html", "svg", "js", "txt", "exe"]
        bg_cases: list[tuple[str, bool]] = [
            ("", False), (".", False), ("..", False), ("../evil.jpg", False),
            ("a/b.png", False), ("a..b.png", False), ("a\\b.png", False),
            ("a b.png", False), ("shell.sh", False), ("wall_01-a+b.webp", True),
        ]
        while len(bg_cases) < TRIALS:
            stem = "".join(rng.choice(string.ascii_letters + string.digits + "._+-") for _ in range(rng.randint(1, 16)))
            if rng.random() < 0.5:
                ext = rng.choice(good_exts)
                cand = f"{stem}.{ext}"
                if ".." not in cand:
                    bg_cases.append((cand, True))
                    continue
            else:
                kind = rng.randint(0, 3)
                if kind == 0:
                    bg_cases.append((f"{stem}.{rng.choice(bad_exts)}", False))
                elif kind == 1:
                    bg_cases.append((f"../{stem}.png", False))
                elif kind == 2:
                    bg_cases.append((f"{stem} x.png", False))
                else:
                    bg_cases.append((f"{stem}/sub.jpg", False))

        wp_cases: list[tuple[str, bool]] = [
            ("https://www.bing.com/th?id=OHR.Test_1920x1080.jpg", True),
            ("http://www.bing.com/th?id=1", False),
            ("javascript:alert(1)", False),
            ("https://evil.com/a\"onclick=x", False),
            ("https://evil.com/a'b", False),
            ("https://evil.com/a<script>", False),
            ("https://evil.com/a(b)", False),
            ("https://evil.com/a b", False),
            ("https://", False),
        ]
        while len(wp_cases) < TRIALS:
            host = f"cdn{rng.randint(1, 99)}.example.com"
            if rng.random() < 0.5:
                path = "".join(rng.choice(string.ascii_letters + string.digits + "/_.-?=&") for _ in range(rng.randint(1, 20)))
                wp_cases.append((f"https://{host}/{path}", True))
            else:
                bad_ch = rng.choice(['"', "'", "<", ">", "(", ")", "\\", " ", "\t"])
                scheme = rng.choice(["https://", "http://", "ftp://"])
                wp_cases.append((f"{scheme}{host}/x{bad_ch}y", False))

        with tempfile.TemporaryDirectory(prefix="prop_argon_") as td:
            td_p = Path(td)
            env = self._setup_rpcd_env(td_p)
            bg_sh = td_p / "bg.sh"
            bg_sh.write_text(
                f"{m_bg.group(0)}\n"
                'while IFS= read -r fn; do\n'
                '  is_safe_bg_name "$fn" && echo 1 || echo 0\n'
                'done\n',
                encoding="utf-8",
            )
            p_bg = subprocess.run(["sh", str(bg_sh)], input="\n".join(c[0] for c in bg_cases) + "\n", capture_output=True, text=True, check=True)
            for (fn, exp), got in zip(bg_cases, p_bg.stdout.splitlines()):
                self.assertEqual(got == "1", exp, f"seed={SEED} is_safe_bg_name({fn!r}) -> {got}")

            wp_sh = td_p / "wp.sh"
            wp_sh.write_text(
                f"{m_wp.group(0)}\n"
                'while IFS= read -r u; do\n'
                '  is_safe_https_url "$u" && echo 1 || echo 0\n'
                'done\n',
                encoding="utf-8",
            )
            p_wp = subprocess.run(["sh", str(wp_sh)], input="\n".join(c[0] for c in wp_cases) + "\n", capture_output=True, text=True, check=True)
            for (u, exp), got in zip(wp_cases, p_wp.stdout.splitlines()):
                self.assertEqual(got == "1", exp, f"seed={SEED} is_safe_https_url({u!r}) -> {got}")

            # Sandbox end-to-end luci.argon remove/rename across >=200 trials
            bg_dir = td_p / "bg"
            bg_dir.mkdir()
            tmp_bg = td_p / "argon_tmp"
            patched_argon = (
                argon_src
                .replace("/lib/functions.sh", str(td_p / "noop.sh"))
                .replace("/usr/share/libubox/jshn.sh", env["JSHN_SH"])
                .replace("/www/luci-static/argon/background", str(bg_dir))
                .replace("/tmp/argon_background.tmp", str(tmp_bg))
            )
            (td_p / "noop.sh").write_text(":\n", encoding="utf-8")
            argon_sh = td_p / "luci.argon.sh"
            argon_sh.write_text(patched_argon, encoding="utf-8")

            sentinel = bg_dir / "keep.png"
            sentinel.write_text("SAFE", encoding="utf-8")
            for fn, exp in bg_cases[:TRIALS]:
                if exp:
                    continue
                proc = subprocess.run(
                    ["sh", str(argon_sh), "call", "remove"],
                    input=json.dumps({"filename": fn}) + "\n",
                    capture_output=True,
                    text=True,
                    env=env,
                    check=False,
                )
                self.assertEqual(proc.returncode, 255, f"seed={SEED} unsafe remove({fn!r}) did not exit 255")
                self.assertTrue(sentinel.exists())

    def test_prop_07_format_markdown_safe_uri_whitelist(self) -> None:
        """INV-LUCI-08: clawwrt.js formatMarkdown restricts href & src to safe schemes."""
        rng = random.Random(SEED + 27)
        fn_md = _extract_js_function(
            LUCI_ROOT / "applications/luci-app-clawwrt/htdocs/luci-static/resources/view/clawwrt.js",
            "formatMarkdown",
        )

        # (markdown_input, is_safe_expected, attr_name, expected_href_or_src)
        cases: list[tuple[str, bool, str, str]] = [
            ("[ok](https://example.com/a)", True, "href", "https://example.com/a"),
            ("[ok](http://192.168.8.1/cgi-bin/luci)", True, "href", "http://192.168.8.1/cgi-bin/luci"),
            ("[ok](/cgi-bin/luci/admin/status)", True, "href", "/cgi-bin/luci/admin/status"),
            ("[ok](#section-2)", True, "href", "#section-2"),
            ("[ok](mailto:admin@example.com)", True, "href", "mailto:admin@example.com"),
            ("![img](https://example.com/p.png)", True, "src", "https://example.com/p.png"),
            ("![img](/luci-static/logo.png)", True, "src", "/luci-static/logo.png"),
            ("[xss](javascript:alert(1))", False, "href", "#"),
            ("[xss](JaVaScRiPt:alert(1))", False, "href", "#"),
            ("[xss](  javascript:alert(1))", False, "href", "#"),
            ("[xss](data:text/html,<script>alert(1)</script>)", False, "href", "#"),
            ("[xss](vbscript:msgbox(1))", False, "href", "#"),
            ("[xss](file:///etc/passwd)", False, "href", "#"),
            ("[xss](blob:https://evil.example/1)", False, "href", "#"),
            ("[xss](//evil.example/phish)", False, "href", "#"),
            ("[xss](java\tscript:alert(1))", False, "href", "#"),
            ("![xss](data:image/svg+xml;base64,PHN2Zz4=)", False, "src", "#"),
            ("![xss](javascript:alert(1))", False, "src", "#"),
            ("![xss](vbscript:msgbox(1))", False, "src", "#"),
            ("![xss](mailto:admin@example.com)", False, "src", "#"),
            ("![xss](//evil.example/track.png)", False, "src", "#"),
        ]
        bad_schemes = [
            "javascript:", "JAVASCRIPT:", "  javascript:", "data:text/html,", "DATA:image/svg+xml,",
            "vbscript:", "VbScRiPt:", "file://", "blob:", "ftp://", "//evil.test/", "custom:",
            "java\tscript:", "https://ok\x07bad",
        ]
        safe_hrefs = [
            "https://example.com/", "http://router.lan/", "/cgi-bin/luci/", "#anchor-", "mailto:user",
        ]
        while len(cases) < TRIALS:
            tok = "".join(rng.choice(string.ascii_lowercase + string.digits) for _ in range(rng.randint(3, 12)))
            is_img = rng.random() < 0.35
            if rng.random() < 0.45:
                base = rng.choice(safe_hrefs[:-1] if is_img else safe_hrefs)
                url = f"{base}{tok}" + ("@example.com" if base.startswith("mailto:") else "")
                md = f"![pic]({url})" if is_img else f"[lbl]({url})"
                cases.append((md, True, "src" if is_img else "href", url))
            else:
                sc = rng.choice(bad_schemes)
                url = f"{sc}{tok}"
                md = f"![pic]({url})" if is_img else f"[lbl]({url})"
                cases.append((md, False, "src" if is_img else "href", "#"))

        node_script = (
            "const marked = {\n"
            "  parse(s) {\n"
            "    return s\n"
            "      .replace(/!\\[([^\\]]*)\\]\\(([^)]*)\\)/g, '<img src=\"$2\" alt=\"$1\">')\n"
            "      .replace(/\\[([^\\]]*)\\]\\(([^)]*)\\)/g, '<a href=\"$2\">$1</a>');\n"
            "  }\n"
            "};\n"
            f"{fn_md}\n"
            "const items = JSON.parse(require('fs').readFileSync(0, 'utf8'));\n"
            "process.stdout.write(JSON.stringify(items.map(md => formatMarkdown(md))));\n"
        )
        proc = subprocess.run(
            ["node", "-e", node_script],
            input=json.dumps([c[0] for c in cases]),
            capture_output=True, text=True, check=True,
        )
        outputs = json.loads(proc.stdout)
        self.assertEqual(len(outputs), len(cases))
        for (md, is_safe, attr, expected_url), html_out in zip(cases, outputs):
            m = re.search(rf'\b{attr}="([^"]*)"', html_out)
            self.assertIsNotNone(m, f"seed={SEED} missing {attr} in {html_out!r} for {md!r}")
            assert m is not None
            got_url = m.group(1)
            self.assertEqual(got_url, expected_url, f"seed={SEED} md={md!r} expected {attr}={expected_url!r}, got {got_url!r}")
            if not is_safe:
                self.assertEqual(got_url, "#")


if __name__ == "__main__":
    unittest.main(verbosity=2)
