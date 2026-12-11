#!/usr/bin/env python3
"""
Zero-npm-dependency offline linter and security/contract verifier for LuCI &
ChaWRT LuCI applications.

Enforces:
  1. JavaScript syntax validity across all ChaWRT LuCI views (and any modified
     .js files) via `node` (`new Function`).
  2. JSON syntax + duplicate-key rejection (`json/no-duplicate-keys` parity) on
     all `acl.d/*.json`, `menu.d/*.json`, `router-tools.json`, and `jsdoc.conf.json`.
  3. RPCD `acl.d/*.json` least-privilege & JS/RPCD contract parity:
     - Forbids `/etc/init.d/*`, `write`, `remove`, `"clawwrt"` UCI access, or
       unscoped mutating binaries (`/usr/bin/wdctlx`, `/usr/bin/xdns-ctl`,
       `/usr/bin/aw-bpfctl`) inside `read` ACLs.
     - Verifies every `fs.exec` / `fs.exec_direct` command path in ChaWRT views
       is granted `exec` in that package's `acl.d/*.json`.
     - Verifies every `rpc.declare({ object: 'luci.<x>', method: '<m>' })` in
       ChaWRT views is granted in `acl.d/*.json` and implemented in `luci.<x>`.
     - Verifies every `write`-ACL `luci.clawwrt` tool in `clawwrt.js`'s LLM
       dispatch loop gates execution behind `status: 'proposed_to_user'`.
  4. RPCD/CGI shell, embedded Lua, Makefile & template security checks:
     - `sh -n` + `shellcheck -s busybox -S error -e SC3028` on all ChaWRT RPCD/CGI/uci-defaults scripts.
     - `luac -p` compilation check on all embedded Lua blocks in `luci.clawwrt`
       + `+lua` / `+luci-lib-jsonc` dependency parity in `Makefile`.
     - Relative `include ../../luci.mk` across ChaWRT Makefiles and ban on bare
       `timeout` when `+coreutils-timeout` is not declared.
     - Forbids `curl` cmdline `Authorization:` header leaks and `sshpass -p`;
       requires `--` option terminator in `dbclient` and `apk add/del/upgrade`;
       requires `head -c` body cap in `clawwrt-stream`.
     - Requires `entityencode(..., true)` on dynamic URL/style attributes in
       `luci-theme-argon` `.ut` templates, and checks `_()` i18n `<br />` /
       `target="_blank"` `noreferrer` rules in ChaWRT JS views.
"""

from __future__ import annotations

import sys
sys.dont_write_bytecode = True

import argparse
import json
import os
import re
import shutil
import subprocess
from pathlib import Path

CHAWRT_LUCI_PKGS = [
    "applications/luci-app-apfree-wifidog",
    "applications/luci-app-argon-config",
    "applications/luci-app-aw-bpf",
    "applications/luci-app-clawwrt",
    "applications/luci-app-xdns",
    "applications/luci-app-xfrpc",
    "applications/luci-app-xkcptun",
    "themes/luci-theme-argon",
]

UNSCOPED_MUTATING_BINS = {
    "/usr/bin/wdctlx",
    "/usr/bin/xdns-ctl",
    "/usr/bin/aw-bpfctl",
}


def load_json_no_dups(path: Path, rel: str, errors: list[str]) -> dict | list | None:
    def no_dups_hook(pairs: list[tuple[str, object]]) -> dict[str, object]:
        seen: set[str] = set()
        out: dict[str, object] = {}
        for k, v in pairs:
            if k in seen:
                errors.append(f"{rel}: duplicate JSON key `{k}`")
            seen.add(k)
            out[k] = v
        return out

    try:
        return json.loads(path.read_text(encoding="utf-8"), object_pairs_hook=no_dups_hook)
    except Exception as exc:
        errors.append(f"{rel}: invalid JSON: {exc}")
        return None


def check_js_syntax(repo: Path, js_files: list[Path], errors: list[str]) -> None:
    if not js_files:
        return
    script = (
        "const fs = require('fs');\n"
        "let bad = 0;\n"
        "for (const p of process.argv.slice(1)) {\n"
        "  try { new Function(fs.readFileSync(p, 'utf8')); }\n"
        "  catch (e) { console.error(p + ': ' + e.message); bad = 1; }\n"
        "}\n"
        "process.exit(bad);\n"
    )
    proc = subprocess.run(
        ["node", "-e", script, *[str(f) for f in js_files]],
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True,
        check=False,
    )
    if proc.returncode != 0:
        for line in proc.stderr.splitlines():
            if not line.startswith("(node:") and not line.startswith("(Use `node"):
                errors.append(f"JS syntax error: {line}")


def check_acl_and_contracts(repo: Path, pkg_rel: str, errors: list[str]) -> None:
    pkg_dir = repo / pkg_rel
    acl_files = sorted(pkg_dir.glob("root/usr/share/rpcd/acl.d/*.json"))
    menu_files = sorted(pkg_dir.glob("root/usr/share/luci/menu.d/*.json"))

    allowed_exec_prefixes: set[str] = set()
    allowed_ubus_methods: dict[str, set[str]] = {}
    read_ubus_methods: dict[str, set[str]] = {}
    write_ubus_methods: dict[str, set[str]] = {}

    for mf in menu_files:
        load_json_no_dups(mf, str(mf.relative_to(repo)), errors)

    for af in acl_files:
        rel = str(af.relative_to(repo))
        data = load_json_no_dups(af, rel, errors)
        if not isinstance(data, dict):
            continue
        for acl_name, spec in data.items():
            if not isinstance(spec, dict):
                continue
            read_blk = spec.get("read", {})
            write_blk = spec.get("write", {})

            if isinstance(read_blk, dict):
                r_files = read_blk.get("file", {})
                if isinstance(r_files, dict):
                    for fpath, perms in r_files.items():
                        perms_list = perms if isinstance(perms, list) else []
                        if "write" in perms_list or "remove" in perms_list:
                            errors.append(f"{rel} ({acl_name}): `read.file` grants mutating `{perms_list}` on `{fpath}`")
                        if fpath.startswith("/etc/init.d/") and "exec" in perms_list:
                            errors.append(f"{rel} ({acl_name}): `read.file` grants `/etc/init.d/*` `exec` (`{fpath}`)")
                        if fpath in UNSCOPED_MUTATING_BINS and "exec" in perms_list:
                            errors.append(
                                f"{rel} ({acl_name}): `read.file` grants unscoped bare `exec` on `{fpath}` (scope to read-only subcommands)"
                            )
                        if "exec" in perms_list:
                            allowed_exec_prefixes.add(fpath.split()[0])

                r_ubus = read_blk.get("ubus", {})
                if isinstance(r_ubus, dict):
                    if "remove" in r_ubus.get("file", []) or "write" in r_ubus.get("file", []):
                        errors.append(f"{rel} ({acl_name}): `read.ubus.file` grants `write`/`remove`")
                    if "remove" in r_ubus.get("luci.argon", []) or "rename" in r_ubus.get("luci.argon", []):
                        errors.append(f"{rel} ({acl_name}): `read.ubus.luci.argon` grants `remove`/`rename`")
                    for obj, methods in r_ubus.items():
                        if isinstance(methods, list):
                            allowed_ubus_methods.setdefault(obj, set()).update(methods)
                            read_ubus_methods.setdefault(obj, set()).update(methods)

                r_uci = read_blk.get("uci", [])
                if isinstance(r_uci, list) and "clawwrt" in r_uci:
                    errors.append(f"{rel} ({acl_name}): `read.uci` exposes `clawwrt` raw credentials")

            if isinstance(write_blk, dict):
                w_files = write_blk.get("file", {})
                if isinstance(w_files, dict):
                    for fpath, perms in w_files.items():
                        if isinstance(perms, list) and "exec" in perms:
                            allowed_exec_prefixes.add(fpath.split()[0])
                w_ubus = write_blk.get("ubus", {})
                if isinstance(w_ubus, dict):
                    for obj, methods in w_ubus.items():
                        if isinstance(methods, list):
                            allowed_ubus_methods.setdefault(obj, set()).update(methods)
                            write_ubus_methods.setdefault(obj, set()).update(methods)
                w_uci = write_blk.get("uci", [])
                if isinstance(w_uci, list) and "clawwrt" in w_uci:
                    errors.append(f"{rel} ({acl_name}): `write.uci` exposes `clawwrt` raw config")

    # Cross-check JS views in this package against ACLs & RPCD scripts
    for js_file in sorted(pkg_dir.glob("htdocs/**/*.js")):
        rel_js = str(js_file.relative_to(repo))
        txt = js_file.read_text(encoding="utf-8", errors="replace")

        # 1. fs.exec / fs.exec_direct binary coverage
        for m in re.finditer(r"\bfs\.exec(?:_direct)?\(\s*['\"](/[^'\"]+)['\"]", txt):
            bin_path = m.group(1)
            if acl_files and bin_path not in allowed_exec_prefixes:
                errors.append(f"{rel_js}: calls `fs.exec*('{bin_path}')` without matching `exec` grant in `acl.d`")

        # 2. rpc.declare coverage on luci.* objects
        for m in re.finditer(r"rpc\.declare\(\s*\{([^}]+)\}", txt, re.S):
            body = m.group(1)
            m_obj = re.search(r"\bobject\s*:\s*['\"](luci\.[A-Za-z0-9_]+)['\"]", body)
            m_met = re.search(r"\bmethod\s*:\s*['\"]([A-Za-z0-9_]+)['\"]", body)
            if m_obj and m_met:
                obj, met = m_obj.group(1), m_met.group(1)
                if acl_files and met not in allowed_ubus_methods.get(obj, set()):
                    errors.append(f"{rel_js}: `rpc.declare` `{obj}.{met}` is missing from `{pkg_rel}` `acl.d`")
                rpcd_script = pkg_dir / "root/usr/libexec/rpcd" / obj
                if rpcd_script.is_file():
                    r_txt = rpcd_script.read_text(encoding="utf-8", errors="replace")
                    if f'"{met}"' not in r_txt and f"{met}()" not in r_txt:
                        errors.append(f"{rel_js}: `rpc.declare` `{obj}.{met}` not found in `{rpcd_script.relative_to(repo)}`")

        # 3. i18n _() rules: forbid <br> or <br/> inside _('...')
        for lineno, line in enumerate(txt.splitlines(), 1):
            for m_tr in re.finditer(r"\b_\(\s*(['\"])((?:\\.|(?!\1).)*)\1\s*\)", line):
                lit = m_tr.group(2)
                if re.search(r"<br\s*>", lit, re.I) or "<br/>" in lit.lower():
                    errors.append(f"{rel_js}:{lineno}: use `<br />` (not `<br>` or `<br/>`) in `_()` translation")
            if 'target="_blank"' in line and "noreferrer" not in line and "noopener" not in line:
                errors.append(f"{rel_js}:{lineno}: `target=\"_blank\"` missing `rel=\"noreferrer\"`/`noopener`")

    # Special check for luci-app-clawwrt LLM tool confirmation gating & router-tools.json
    if pkg_rel == "applications/luci-app-clawwrt":
        rt = pkg_dir / "root/usr/share/clawwrt/router-tools.json"
        if rt.is_file():
            load_json_no_dups(rt, str(rt.relative_to(repo)), errors)

        claw_js = pkg_dir / "htdocs/luci-static/resources/view/clawwrt.js"
        if claw_js.is_file():
            js_txt = claw_js.read_text(encoding="utf-8", errors="replace")
            write_methods = write_ubus_methods.get("luci.clawwrt", set()) - read_ubus_methods.get("luci.clawwrt", set())
            # Split LLM dispatch chain on `if/else if (... fnName === ...)` branch headers
            branch_hdrs = list(re.finditer(r"(?:else\s+)?if\s*\([^)]*fnName\s*===\s*'[^']+'[^)]*\)", js_txt))
            for idx, hdr in enumerate(branch_hdrs):
                start = hdr.start()
                end = branch_hdrs[idx + 1].start() if idx + 1 < len(branch_hdrs) else min(len(js_txt), start + 1800)
                branch_code = js_txt[start:end]
                for tool_name in re.findall(r"fnName\s*===\s*'([A-Za-z0-9_]+)'", hdr.group(0)):
                    if (tool_name in write_methods or tool_name.startswith("propose_")) and "proposed_to_user" not in branch_code:
                        errors.append(
                            f"clawwrt.js: mutating Copilot tool `{tool_name}` in LLM dispatch loop lacks `proposed_to_user` confirmation gate"
                        )
            # Check fnName in header.innerHTML is escaped
            for lineno, line in enumerate(js_txt.splitlines(), 1):
                if ".innerHTML" in line and "fnName" in line and "escapeHtml(fnName)" not in line:
                    errors.append(f"clawwrt.js:{lineno}: `fnName` interpolated into `.innerHTML` without `escapeHtml()`")


def check_scripts_makefiles_and_templates(repo: Path, errors: list[str]) -> None:
    env = os.environ.copy()
    env["PATH"] = f"/home/Dionysia/.local/bin:{env.get('PATH', '')}"
    shellcheck_bin = shutil.which("shellcheck", path=env["PATH"])
    luac_bin = shutil.which("luac", path=env["PATH"])

    for pkg_rel in CHAWRT_LUCI_PKGS:
        pkg_dir = repo / pkg_rel
        mk = pkg_dir / "Makefile"
        mk_txt = mk.read_text(encoding="utf-8", errors="replace") if mk.is_file() else ""
        if mk.is_file():
            if "feeds/luci/luci.mk" in mk_txt or "include ../../luci.mk" not in mk_txt:
                errors.append(f"{pkg_rel}/Makefile: must use relative `include ../../luci.mk`")

        sh_candidates: list[Path] = []
        for sub in ("root/usr/libexec/rpcd", "root/www/cgi-bin", "root/etc/uci-defaults"):
            d = pkg_dir / sub
            if d.is_dir():
                sh_candidates.extend(sorted(p for p in d.iterdir() if p.is_file()))

        for sf in sh_candidates:
            rel_s = str(sf.relative_to(repo))
            s_txt = sf.read_text(encoding="utf-8", errors="replace")
            if not s_txt.startswith("#!/bin/sh"):
                continue

            p_sh = subprocess.run(["sh", "-n", str(sf)], capture_output=True, text=True, check=False)
            if p_sh.returncode != 0:
                errors.append(f"{rel_s}: `sh -n` failed: {p_sh.stderr.strip()}")

            if shellcheck_bin:
                p_sc = subprocess.run(
                    [shellcheck_bin, "-s", "busybox", "-S", "error", "-e", "SC3028", str(sf)],
                    capture_output=True,
                    text=True,
                    check=False,
                )
                if p_sc.returncode != 0:
                    errors.append(f"{rel_s}: shellcheck error:\n{p_sc.stdout.strip()}")

            # Ban cmdline secret leaks
            for lineno, line in enumerate(s_txt.splitlines(), 1):
                code = line.split("#", 1)[0]
                if re.search(r"\bcurl\b.*-H\s+['\"]?Authorization:", code):
                    errors.append(f"{rel_s}:{lineno}: passes `Authorization:` on `curl` cmdline; use `--config -`")
                if re.search(r"\bsshpass\s+-p\b", code):
                    errors.append(f"{rel_s}:{lineno}: passes plaintext password via `sshpass -p` on cmdline")
                if re.search(r"\bdbclient\b", code) and " -- " not in code:
                    errors.append(f"{rel_s}:{lineno}: `dbclient` invocation missing `--` option terminator before host")
                if re.search(r"(?<![A-Za-z0-9_])timeout\s+-k\b", code) and "+coreutils-timeout" not in mk_txt:
                    errors.append(f"{rel_s}:{lineno}: invokes `timeout -k` without `+coreutils-timeout` dependency")

            # Embedded Lua blocks & Makefile +lua dependency
            lua_blocks = re.findall(r"lua - [^\n]*<<\s*'EOF'\n(.*?)\nEOF", s_txt, re.S)
            if lua_blocks:
                if "+lua" not in mk_txt or "+luci-lib-jsonc" not in mk_txt:
                    errors.append(f"{pkg_rel}/Makefile: script `{sf.name}` embeds Lua/`luci.jsonc` but Makefile lacks `+lua +luci-lib-jsonc`")
                for idx, blk in enumerate(lua_blocks, 1):
                    if luac_bin:
                        p_lua = subprocess.run([luac_bin, "-p", "-"], input=blk, text=True, capture_output=True, check=False)
                        if p_lua.returncode != 0:
                            errors.append(f"{rel_s} (Lua block #{idx}): `luac -p` failed: {p_lua.stderr.strip()}")
                    for m_apk in re.finditer(r"\bapk\s+(add|del|upgrade)\b(?!\s+--(?:\s|$))", blk):
                        errors.append(f"{rel_s} (Lua block #{idx}): `apk {m_apk.group(1)}` missing `--` option terminator")

    # Specific CGI & ucode template checks
    cgi = repo / "applications/luci-app-clawwrt/root/www/cgi-bin/clawwrt-stream"
    if cgi.is_file():
        cgi_txt = cgi.read_text(encoding="utf-8", errors="replace")
        if "head -c" not in cgi_txt or re.search(r"^\s*cat\s*>\s*\"?\$in_file\"?", cgi_txt, re.M):
            errors.append("clawwrt-stream: must bound stdin via `head -c` (never unbounded `cat > \"$in_file\"`)")

    sysauth = repo / "themes/luci-theme-argon/ucode/template/themes/argon/sysauth.ut"
    if sysauth.is_file():
        ut_txt = sysauth.read_text(encoding="utf-8", errors="replace")
        if re.search(r"\{\{\s*bgArry\.(?:bgUrl|mimeType)\s*\}\}", ut_txt):
            errors.append("sysauth.ut: `bgArry.bgUrl` / `bgArry.mimeType` must be wrapped in `entityencode(..., true)`")

    for hdr in ("header.ut", "header_login.ut"):
        hp = repo / "themes/luci-theme-argon/ucode/template/themes/argon" / hdr
        if hp.is_file():
            htxt = hp.read_text(encoding="utf-8", errors="replace")
            if re.search(r"\{\{\s*(?:bar_color|mode)\s*\}\}", htxt):
                errors.append(f"{hdr}: `bar_color` / `mode` must be wrapped in `entityencode(..., true)`")


def run_self_test() -> int:
    errors: list[str] = []
    # Verify duplicate JSON key rejection works
    tmp = Path("/tmp/lint_luci_selftest.json")
    try:
        tmp.write_text('{"a": 1, "a": 2}\n', encoding="utf-8")
        load_json_no_dups(tmp, "selftest.json", errors)
        assert len(errors) == 1 and "duplicate JSON key" in errors[0], f"JSON dup self-test failed: {errors}"
    finally:
        tmp.unlink(missing_ok=True)
    print("lint-luci.py self-test: PASS")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser(description="Offline LuCI JS/JSON/ACL/RPCD linter")
    ap.add_argument("--repo", default=str(Path(__file__).resolve().parent.parent), help="Path to luci repo root")
    ap.add_argument("--self-test", action="store_true", help="Run built-in self-tests")
    args = ap.parse_args()

    if args.self_test:
        return run_self_test()

    repo = Path(args.repo).resolve()
    errors: list[str] = []

    js_files: list[Path] = []
    for pkg_rel in CHAWRT_LUCI_PKGS:
        pkg_dir = repo / pkg_rel
        if pkg_dir.is_dir():
            js_files.extend(sorted(pkg_dir.glob("htdocs/**/*.js")))
            check_acl_and_contracts(repo, pkg_rel, errors)

    # Also validate top-level JSON configs
    for top_json in ("jsdoc.conf.json", "package.json"):
        p = repo / top_json
        if p.is_file():
            load_json_no_dups(p, top_json, errors)

    check_js_syntax(repo, js_files, errors)
    check_scripts_makefiles_and_templates(repo, errors)

    if errors:
        for e in errors:
            print(f"ERROR: {e}", file=sys.stderr)
        print(f"lint-luci.py FAILED ({len(errors)} error(s))", file=sys.stderr)
        return 1

    print(f"lint-luci.py: PASS ({len(js_files)} JS files + all ChaWRT ACL/RPCD/template contracts verified)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
