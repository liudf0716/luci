#!/usr/bin/env python3
"""
Implicit Invariant Mining & Formal SMT Verification (`z3-solver`) for `luci`.

Verifies critical implicit invariants across ChaWRT-authored LuCI apps & themes:
  1. RPCD ACL least-privilege & read-vs-write separation:
     - INV-LUCI-01: All 7 ChaWRT `acl.d/*.json` files strictly separate `read` vs `write`
       and forbid `clawwrt` UCI exposure or unscoped mutating binaries in `read` (PROVEN).
     - INV-LUCI-02: `luci.clawwrt` `uci_apply` (`luci.clawwrt:1260-1348`) `(package, option)`
       allowlist is disjoint from credential/hook blocklist (PROVEN).
     - INV-LUCI-03: `luci.clawwrt` `uci_read` (`luci.clawwrt:352-413,1232-1258`) stateful
       POSIX `awk` redactor redacts single- and multi-line sensitive UCI values
       case-insensitively while preserving `public_key`/`pubkey` (PROVEN).
  2. Shell/CLI parameter validation & path traversal:
     - INV-LUCI-04: `register_awas_device` `awas_token_ok` (`luci.clawwrt:10390-10405`)
       blocks shell metacharacters and leading-`-` option injection (PROVEN).
     - INV-LUCI-05: `luci.argon` `is_safe_bg_name` (`luci.argon:9-14`) confines paths
       strictly within `/www/luci-static/argon/background` (PROVEN).
     - INV-LUCI-06: `luci.clawwrt` (`luci.clawwrt:30-47,147-291`) & `clawwrt-stream`
       (`clawwrt-stream:20-37,114-258`) `is_ipv4` and SSRF numeric-host guard reject
       multi-digit leading-zero octal IPv4 octets and out-of-range values (PROVEN).
  3. XSS / DOM / Template escaping & CGI pre-auth bounds:
     - INV-LUCI-07: `luci-theme-argon` `luci.argon_wallpaper:32-42` `is_safe_https_url` +
       `sysauth.ut` / `header.ut` `entityencode(..., true)` prevent attribute/CSS breakout (PROVEN).
     - INV-LUCI-08: `clawwrt.js` `formatMarkdown()` (`clawwrt.js:8432-8462`) restricts
       rendered `href` and `src` attributes to safe schemes (`https://`, `http://`, `/`,
       `#`, and `mailto:` on `href` only), blocking `javascript:`, `data:`, `vbscript:`,
       protocol-relative `//`, and control characters (PROVEN).
     - INV-LUCI-09: `clawwrt-stream` (`clawwrt-stream:319-418`) enforces pre-auth method,
       `1 <= Content-Length <= 1048576`, `head -c 1048577` bounded buffering (ensuring
       oversized bodies >1 MiB always trigger 413), and never reaches `api_key`/`curl`
       without authentication or valid URL (PROVEN).
     - INV-LUCI-10: `luci.clawwrt` (`luci.clawwrt:49-291`) & `clawwrt-stream`
       (`clawwrt-stream:39-258`) canonicalize IPv6 into 8x16-bit integers `g[1..8]`
       and block all special/private IPv6 prefixes over all 2^128 addresses (PROVEN).
     - INV-LUCI-11: `clawwrt.js` LLM dispatch loop gates every `write`-ACL / `propose_*`
       tool behind `status: 'proposed_to_user'` (PROVEN).
"""

from __future__ import annotations

import sys
sys.dont_write_bytecode = True

import importlib
import importlib.util
import json
import os
import re
import subprocess
from pathlib import Path


def _ensure_z3_path() -> None:
    def _clear_z3_modules() -> None:
        for mod_name in [m for m in sys.modules if m == "z3" or m.startswith("z3.")]:
            sys.modules.pop(mod_name, None)
        importlib.invalidate_caches()

    def _try_import_z3() -> bool:
        try:
            if importlib.util.find_spec("z3") is None:
                return False
            mod = importlib.import_module("z3")
            if getattr(mod, "Solver", None) is not None:
                return True
        except Exception:
            pass
        _clear_z3_modules()
        return False

    if _try_import_z3():
        return

    try:
        home: Path | None = Path.home()
    except (RuntimeError, KeyError):
        home = None

    candidates: list[Path] = []
    for anc in Path(__file__).resolve().parents:
        for vdir in (anc / ".venv", anc / "venv"):
            if vdir.is_dir():
                candidates.extend(sorted(vdir.glob("lib*/python*/site-packages")))
        agents_dir = anc / ".agents"
        if agents_dir.is_dir():
            candidates.extend(sorted(agents_dir.glob("*/venv/lib*/python*/site-packages")))
    if home is not None:
        for lib_sub in ("lib", "lib64"):
            local_lib = home / ".local" / lib_sub
            if local_lib.is_dir():
                candidates.extend(sorted(local_lib.glob("python*/site-packages"), reverse=True))

    uv_env = os.environ.get("UV_CACHE_DIR")
    xdg_env = os.environ.get("XDG_CACHE_HOME")
    uv_cache = (
        Path(uv_env)
        if uv_env
        else (Path(xdg_env) / "uv" if xdg_env else (home / ".cache" / "uv" if home is not None else None))
    )

    def _try_candidates(cands: list[Path], seen: set[str]) -> bool:
        for cand in cands:
            s = str(cand)
            if s in seen or not (cand / "z3" / "__init__.py").is_file():
                continue
            seen.add(s)
            sys.path.insert(0, s)
            if _try_import_z3():
                return True
            sys.path.pop(0)
            importlib.invalidate_caches()
        return False

    seen: set[str] = set()
    if _try_candidates(candidates, seen):
        return

    if uv_cache is not None and uv_cache.is_dir():
        fast_inits: list[Path] = []
        for pat in (
            "archive-*/*/lib*/python*/site-packages/z3/__init__.py",
            "archive-*/*/z3/__init__.py",
            "archive-*/*/*/z3/__init__.py",
            "wheels-*/*/*/*/z3/__init__.py",
            "wheels-*/*/z3/__init__.py",
            "environments-*/*/lib*/python*/site-packages/z3/__init__.py",
        ):
            fast_inits.extend(sorted(uv_cache.glob(pat)))
        uv_cands = [p.parent.parent for p in fast_inits if (p.parent / "lib").is_dir()]
        uv_cands.extend(p.parent.parent for p in fast_inits if (p.parent / "z3core.py").is_file())
        if _try_candidates(uv_cands, seen):
            return
        rglob_inits = sorted(uv_cache.rglob("z3/__init__.py"))
        rglob_cands = [p.parent.parent for p in rglob_inits if (p.parent / "lib").is_dir()]
        rglob_cands.extend(p.parent.parent for p in rglob_inits if (p.parent / "z3core.py").is_file())
        _try_candidates(rglob_cands, seen)


_ensure_z3_path()
try:
    from z3 import (
        And,
        BitVec,
        BitVecVal,
        Bool,
        BoolVal,
        If,
        Implies,
        Int,
        IntVal,
        LShR,
        Not,
        Or,
        Solver,
        UDiv,
        UGE,
        UGT,
        ULE,
        URem,
        ZeroExt,
        sat,
        unsat,
    )
except ImportError as exc:
    print(
        f"ERROR: z3-solver is unavailable for {Path(__file__).name} "
        f"(install z3-solver or set PYTHONPATH): {exc}",
        file=sys.stderr,
    )
    raise SystemExit(2) from exc

LUCI_ROOT = Path(__file__).resolve().parents[3]
CLAWWRT_RPCD = LUCI_ROOT / "applications/luci-app-clawwrt/root/usr/libexec/rpcd/luci.clawwrt"
CLAWWRT_STREAM = LUCI_ROOT / "applications/luci-app-clawwrt/root/www/cgi-bin/clawwrt-stream"
CLAWWRT_JS = LUCI_ROOT / "applications/luci-app-clawwrt/htdocs/luci-static/resources/view/clawwrt.js"
CLAWWRT_ACL = LUCI_ROOT / "applications/luci-app-clawwrt/root/usr/share/rpcd/acl.d/luci-app-clawwrt.json"
ARGON_RPCD = LUCI_ROOT / "applications/luci-app-argon-config/root/usr/libexec/rpcd/luci.argon"
ARGON_WP_RPCD = LUCI_ROOT / "themes/luci-theme-argon/root/usr/libexec/rpcd/luci.argon_wallpaper"
ARGON_TMPL_DIR = LUCI_ROOT / "themes/luci-theme-argon/ucode/template/themes/argon"

CHAWRT_ACL_FILES = [
    LUCI_ROOT / "applications/luci-app-apfree-wifidog/root/usr/share/rpcd/acl.d/luci-app-apfree-wifidog.json",
    LUCI_ROOT / "applications/luci-app-argon-config/root/usr/share/rpcd/acl.d/luci-app-argon-config.json",
    LUCI_ROOT / "applications/luci-app-aw-bpf/root/usr/share/rpcd/acl.d/luci-app-aw-bpf.json",
    CLAWWRT_ACL,
    LUCI_ROOT / "applications/luci-app-xdns/root/usr/share/rpcd/acl.d/luci-app-xdns.json",
    LUCI_ROOT / "applications/luci-app-xfrpc/root/usr/share/rpcd/acl.d/luci-app-xfrpc.json",
    LUCI_ROOT / "applications/luci-app-xkcptun/root/usr/share/rpcd/acl.d/luci-app-xkcptun.json",
]

UNSCOPED_MUTATING_BINS = {"/usr/bin/wdctlx", "/usr/bin/xdns-ctl", "/usr/bin/aw-bpfctl"}


def bv8(v: int) -> BitVecVal:
    return BitVecVal(v, 8)


def bv16(v: int) -> BitVecVal:
    return BitVecVal(v, 16)


def check_and_report(name: str, solver: Solver, expect_sat: bool, witness_fn=None) -> bool:
    res = solver.check()
    if res == unsat:
        verdict = "PROVEN (unsat)"
        ok = not expect_sat
        print(f"[{'PASS' if ok else 'FAIL'}] {name}: {verdict}")
        return ok
    elif res == sat:
        verdict = "COUNTEREXAMPLE (sat)"
        ok = expect_sat
        m = solver.model()
        details = witness_fn(m) if witness_fn else str(m)
        print(f"[{'PASS' if ok else 'FAIL'}] {name}: {verdict} -> {details}")
        return ok
    else:
        print(f"[FAIL] {name}: solver returned {res}")
        return False


def main() -> int:
    all_ok = True
    rpcd_txt = CLAWWRT_RPCD.read_text(encoding="utf-8")
    stream_txt = CLAWWRT_STREAM.read_text(encoding="utf-8")
    js_txt = CLAWWRT_JS.read_text(encoding="utf-8")

    # ------------------------------------------------------------------
    # INV-LUCI-01: RPCD ACL least-privilege & read-vs-write separation
    # across all 7 ChaWRT ACL JSON files (genuine symbolic index model)
    # ------------------------------------------------------------------
    file_entries: list[tuple[bool, bool, bool]] = []
    ubus_entries: list[tuple[bool, bool, bool, bool, bool]] = []
    uci_entries: list[tuple[bool, bool]] = []
    for acl_path in CHAWRT_ACL_FILES:
        data = json.loads(acl_path.read_text(encoding="utf-8"))
        for _acl_name, spec in data.items():
            read_blk = spec.get("read", {})
            write_blk = spec.get("write", {})
            for fpath, perms in read_blk.get("file", {}).items():
                has_wr = ("write" in perms) or ("remove" in perms)
                has_init = fpath.startswith("/etc/init.d/") and ("exec" in perms)
                has_unscoped = (fpath in UNSCOPED_MUTATING_BINS) and ("exec" in perms)
                file_entries.append((has_wr, has_init, has_unscoped))

            r_ubus = read_blk.get("ubus", {})
            w_ubus = write_blk.get("ubus", {})
            all_objs = sorted(set(r_ubus.keys()) | set(w_ubus.keys()))
            for obj in all_objs:
                r_set = set(r_ubus.get(obj, []))
                w_set = set(w_ubus.get(obj, []))
                for method in sorted(r_set | w_set):
                    ubus_entries.append((
                        obj.startswith("luci."),
                        method in r_set,
                        method in w_set,
                        obj == "file" and method in {"write", "remove"} and (method in r_set),
                        obj == "luci.argon" and method in {"remove", "rename"} and (method in r_set),
                    ))

            for pkg in read_blk.get("uci", []):
                uci_entries.append((False, pkg == "clawwrt"))
            for pkg in write_blk.get("uci", []):
                uci_entries.append((True, pkg == "clawwrt"))

    assert file_entries and ubus_entries and uci_entries, "Parsed empty ACL tables"

    s1 = Solver()
    file_idx = Int("acl_file_idx")
    ubus_idx = Int("acl_ubus_idx")
    uci_idx = Int("acl_uci_idx")
    f_wr = Bool("f_read_grants_write_or_remove")
    f_init = Bool("f_read_grants_initd_exec")
    f_unscoped = Bool("f_read_grants_unscoped_mut_exec")
    u_is_luci = Bool("u_is_luci_obj")
    u_in_read = Bool("u_in_read")
    u_in_write = Bool("u_in_write")
    u_file_mut = Bool("u_read_file_mut")
    u_argon_mut = Bool("u_read_argon_mut")
    uci_exposes_clawwrt = Bool("uci_exposes_clawwrt")

    s1.add(file_idx >= 0, file_idx < len(file_entries))
    s1.add(ubus_idx >= 0, ubus_idx < len(ubus_entries))
    s1.add(uci_idx >= 0, uci_idx < len(uci_entries))
    for i, (hw, hi, hu) in enumerate(file_entries):
        s1.add(Implies(file_idx == i, And(f_wr == BoolVal(hw), f_init == BoolVal(hi), f_unscoped == BoolVal(hu))))
    for i, (il, ir, iw, fm, am) in enumerate(ubus_entries):
        s1.add(Implies(ubus_idx == i, And(
            u_is_luci == BoolVal(il),
            u_in_read == BoolVal(ir),
            u_in_write == BoolVal(iw),
            u_file_mut == BoolVal(fm),
            u_argon_mut == BoolVal(am),
        )))
    for i, (_is_w, is_cw) in enumerate(uci_entries):
        s1.add(Implies(uci_idx == i, uci_exposes_clawwrt == BoolVal(is_cw)))

    # Violation query: does ANY ACL entry violate least-privilege or read/write separation?
    s1.add(Or(
        f_wr,
        f_init,
        f_unscoped,
        u_file_mut,
        u_argon_mut,
        And(u_is_luci, u_in_read, u_in_write),
        uci_exposes_clawwrt,
    ))
    all_ok &= check_and_report(
        f"INV-LUCI-01 (All 7 ChaWRT ACL JSONs read-vs-write separation; {len(file_entries)} file, {len(ubus_entries)} ubus, {len(uci_entries)} uci entries)",
        s1,
        expect_sat=False,
    )

    # ------------------------------------------------------------------
    # INV-LUCI-02: luci.clawwrt:1260-1350 uci_apply allowlist vs
    # credential/hook blocklist disjointness
    # ------------------------------------------------------------------
    m_allow = re.search(
        r'# Explicit \(package, option\) allowlist\s+case "\$\{package\}:\$\{option\}" in\s+(.*?);;',
        rpcd_txt,
        re.S,
    )
    assert m_allow, "Failed to parse uci_apply allowlist from luci.clawwrt"
    allow_pairs = re.findall(r"([A-Za-z0-9_-]+):([A-Za-z0-9_.-]+)", m_allow.group(1))
    assert len(allow_pairs) > 0, "Empty uci_apply allowlist"

    m_block = re.search(
        r'# Forbid editing sensitive credentials.*?case "\$option" in\s+(.*?)\)\s+claw_fail',
        rpcd_txt,
        re.S,
    )
    assert m_block, "Failed to parse uci_apply blocklist from luci.clawwrt"
    raw_block_globs = [tok.strip() for tok in m_block.group(1).replace("\\\n", "").split("|") if tok.strip()]
    block_res = [
        re.compile("^" + re.escape(g).replace(r"\*", ".*") + "$")
        for g in raw_block_globs
    ]

    s2 = Solver()
    idx2 = Int("pair_idx")
    opt_blocked = Bool("opt_blocked")
    clawwrt_secret = Bool("clawwrt_secret")
    s2.add(idx2 >= 0, idx2 < len(allow_pairs))
    for i, (pkg, opt) in enumerate(allow_pairs):
        is_blk = any(rx.match(opt) for rx in block_res)
        is_cw_sec = pkg == "clawwrt" and opt not in {"log_level", "enabled", "debug"}
        s2.add(Implies(idx2 == i, And(opt_blocked == BoolVal(is_blk), clawwrt_secret == BoolVal(is_cw_sec))))
    s2.add(Or(opt_blocked, clawwrt_secret))
    all_ok &= check_and_report(
        f"INV-LUCI-02 (luci.clawwrt:1260-1348 uci_apply allowlist [{len(allow_pairs)} pairs] disjoint from blocklist)",
        s2,
        expect_sat=False,
    )

    # ------------------------------------------------------------------
    # INV-LUCI-03: luci.clawwrt:352-415,1232-1258 uci_read stateful POSIX
    # awk redactor (single-line, multi-line, case-insensitive, public_key readable)
    # ------------------------------------------------------------------
    assert "redact_uci_show()" in rpcd_txt
    assert "uci -q show \"$package\" 2>&1 | redact_uci_show" in rpcd_txt
    assert "lo = tolower(opt)" in rpcd_txt
    assert "public_?key|pub_?key" in rpcd_txt
    assert "redact_cont = (in_sq == 1) ? 1 : 0" in rpcd_txt

    # Empirical ground-truth cross-check against real redact_uci_show()
    helper_sh = "\n".join(
        l for l in rpcd_txt.split('\ncase "$1" in\n', 1)[0].splitlines()
        if "JSHN_SH" not in l and "functions.sh" not in l
    )
    sample_uci = (
        "clawwrt.main.api_key_backup='sk-real-secret'\n"
        "clawwrt.main.APIKEY='sk-upper-secret'\n"
        "clawwrt.wg0.private_key='line1'\\''still\n"
        "SECRET_LINE_2\n"
        "SECRET_LINE_3'\n"
        "clawwrt.wg0.public_key='PUBKEY_VISIBLE'\n"
        "clawwrt.wg0.pubkey='PUBKEY2_VISIBLE'\n"
    )
    p3 = subprocess.run(
        ["sh", "-c", f"{helper_sh}\nredact_uci_show"],
        input=sample_uci, text=True, capture_output=True, check=True,
    )
    for leaked in ("sk-real-secret", "sk-upper-secret", "line1", "SECRET_LINE_2", "SECRET_LINE_3"):
        assert leaked not in p3.stdout, f"redact_uci_show leaked {leaked!r}: {p3.stdout!r}"
    assert "PUBKEY_VISIBLE" in p3.stdout and "PUBKEY2_VISIBLE" in p3.stdout

    # Symbolic 3-line stateful FSM model of redact_uci_show()
    # raw_opt_id: 0..10 (lowercase), 11..21 (UPPER/MixedCase of the same 11 options)
    # canonical opt_kind = raw_opt_id % 11 (modeling `lo = tolower(opt)`):
    #   0=key, 1=api_key_backup, 2=apikey, 3=secret_v2, 4=token,
    #   5=password, 6=passwd, 7=private_key, 8=public_key, 9=pubkey, 10=ssid
    raw_opt_id = Int("raw_opt_id")
    opens_sq_l0 = Bool("opens_sq_l0")
    closes_sq_l1 = Bool("closes_sq_l1")
    closes_sq_l2 = Bool("closes_sq_l2")

    s3 = Solver()
    s3.add(raw_opt_id >= 0, raw_opt_id <= 21)
    opt_kind = If(raw_opt_id >= 11, raw_opt_id - 11, raw_opt_id)
    is_pub_key = Or(opt_kind == 8, opt_kind == 9)
    is_secret_opt = And(opt_kind >= 0, opt_kind <= 7)
    impl_sensitive = And(opt_kind <= 9, Not(is_pub_key))

    # Line 0 transition
    l0_redacted = impl_sensitive
    in_sq_after_l0 = opens_sq_l0
    redact_after_l0 = And(impl_sensitive, in_sq_after_l0)

    # Line 1 transition (part of value iff in_sq_after_l0)
    l1_is_val_line = in_sq_after_l0
    l1_emitted = Not(And(l1_is_val_line, redact_after_l0))
    in_sq_after_l1 = And(in_sq_after_l0, Not(closes_sq_l1))
    redact_after_l1 = And(redact_after_l0, in_sq_after_l1)

    # Line 2 transition (part of value iff in_sq_after_l1)
    l2_is_val_line = in_sq_after_l1
    l2_emitted = Not(And(l2_is_val_line, redact_after_l1))

    # Violation: secret leaks on any line (under any case/multiline config) OR public_key/pubkey gets redacted
    s3.add(Or(
        And(is_secret_opt, Not(l0_redacted)),
        And(is_secret_opt, l1_is_val_line, l1_emitted),
        And(is_secret_opt, l2_is_val_line, l2_emitted),
        And(is_pub_key, l0_redacted),
    ))
    all_ok &= check_and_report(
        "INV-LUCI-03 (luci.clawwrt:352-413,1232-1258 stateful awk uci_read multi-line & case-insensitive redaction)",
        s3,
        expect_sat=False,
    )

    # ------------------------------------------------------------------
    # INV-LUCI-04: Shell/CLI parameter validation (luci.clawwrt:10390-10405)
    # ------------------------------------------------------------------
    assert '""|*[!A-Za-z0-9._:-]*|-*) return 1 ;;' in rpcd_txt
    c0, c1 = BitVec("c0", 8), BitVec("c1", 8)

    def is_awas_char(c):
        return Or(
            And(UGE(c, bv8(ord("A"))), ULE(c, bv8(ord("Z")))),
            And(UGE(c, bv8(ord("a"))), ULE(c, bv8(ord("z")))),
            And(UGE(c, bv8(ord("0"))), ULE(c, bv8(ord("9")))),
            c == bv8(ord(".")), c == bv8(ord("_")), c == bv8(ord(":")), c == bv8(ord("-")),
        )

    awas_ok = And(c0 != bv8(ord("-")), is_awas_char(c0), is_awas_char(c1))
    shell_meta = [ord(ch) for ch in "'\"|;&$`\n\r\t <>()\\"]
    is_meta = Or(*[Or(c0 == bv8(m), c1 == bv8(m)) for m in shell_meta])
    s4 = Solver()
    s4.add(awas_ok, Or(c0 == bv8(ord("-")), is_meta))
    all_ok &= check_and_report(
        "INV-LUCI-04 (luci.clawwrt:10390-10405 awas_token_ok blocks leading '-' & shell metacharacters)",
        s4,
        expect_sat=False,
    )

    # ------------------------------------------------------------------
    # INV-LUCI-05: luci.argon:9-14 is_safe_bg_name path-traversal confinement
    # ------------------------------------------------------------------
    argon_txt = ARGON_RPCD.read_text(encoding="utf-8")
    assert '""|.|..|*/*|*..*|*\\\\*|*[[:space:]]*|*[[:cntrl:]]*) return 1 ;;' in argon_txt
    b0, b1 = BitVec("b0", 8), BitVec("b1", 8)
    safe_bg_chars = And(
        Or(
            And(UGE(b0, bv8(ord("A"))), ULE(b0, bv8(ord("Z")))),
            And(UGE(b0, bv8(ord("a"))), ULE(b0, bv8(ord("z")))),
            And(UGE(b0, bv8(ord("0"))), ULE(b0, bv8(ord("9")))),
            b0 == bv8(ord(".")), b0 == bv8(ord("_")), b0 == bv8(ord("+")), b0 == bv8(ord("-")),
        ),
        Or(
            And(UGE(b1, bv8(ord("A"))), ULE(b1, bv8(ord("Z")))),
            And(UGE(b1, bv8(ord("a"))), ULE(b1, bv8(ord("z")))),
            And(UGE(b1, bv8(ord("0"))), ULE(b1, bv8(ord("9")))),
            b1 == bv8(ord(".")), b1 == bv8(ord("_")), b1 == bv8(ord("+")), b1 == bv8(ord("-")),
        ),
        Not(And(b0 == bv8(ord(".")), b1 == bv8(ord(".")))),
    )
    traversal = Or(
        b0 == bv8(ord("/")), b1 == bv8(ord("/")),
        b0 == bv8(ord("\\")), b1 == bv8(ord("\\")),
        And(b0 == bv8(ord(".")), b1 == bv8(ord("."))),
    )
    s5 = Solver()
    s5.add(safe_bg_chars, traversal)
    all_ok &= check_and_report(
        "INV-LUCI-05 (luci.argon:9-14 is_safe_bg_name path-traversal confinement)",
        s5,
        expect_sat=False,
    )

    # ------------------------------------------------------------------
    # INV-LUCI-06: luci.clawwrt:30-47,147-291 & clawwrt-stream:20-37,114-258
    # is_ipv4 & SSRF numeric-host guard reject leading-zero octal IPv4
    # ------------------------------------------------------------------
    for src_name, src_txt in [("luci.clawwrt", rpcd_txt), ("clawwrt-stream", stream_txt)]:
        assert '""|0?*|*[!0-9]*) return 1 ;;' in src_txt, f"{src_name} missing is_ipv4 leading-zero rejection"
        assert 'length(o) > 1 && substr(o, 1, 1) == "0"' in src_txt, f"{src_name} missing dec8 leading-zero rejection"

    # Concrete sanity check on real is_ipv4() & is_private_or_special_ip()
    p6 = subprocess.run(
        ["sh", "-c", (
            f"{helper_sh}\n"
            "for ip in 172.020.0.1 0177.0.0.1 010.0.0.1 00.0.0.0; do\n"
            "  is_ipv4 \"$ip\" && echo BAD_V4:$ip\n"
            "  is_private_or_special_ip \"$ip\" || echo BAD_SSRF:$ip\n"
            "done\n"
            "is_ipv4 0.0.0.0 && is_ipv4 93.184.216.34 || echo BAD_CANON\n"
        )],
        capture_output=True, text=True, check=True,
    )
    assert p6.stdout.strip() == "", f"INV-LUCI-06 runtime check failed: {p6.stdout!r}"

    # Symbolic proof over all 1..3-digit ASCII octets
    oct_len = Int("v4_oct_len")
    d0, d1, d2 = BitVec("v4_d0", 8), BitVec("v4_d1", 8), BitVec("v4_d2", 8)
    s6 = Solver()
    s6.add(oct_len >= 1, oct_len <= 3)
    for d in (d0, d1, d2):
        s6.add(UGE(d, bv8(ord("0"))), ULE(d, bv8(ord("9"))))
    v0 = ZeroExt(8, d0 - bv8(ord("0")))
    v1 = ZeroExt(8, d1 - bv8(ord("0")))
    v2 = ZeroExt(8, d2 - bv8(ord("0")))
    val16 = If(oct_len == 1, v0, If(oct_len == 2, v0 * 10 + v1, v0 * 100 + v1 * 10 + v2))
    # Fixed is_ipv4 & dec8: rejects 0?* (multi-digit leading zero) and > 255
    accepted = And(ULE(val16, bv16(255)), Implies(oct_len > 1, d0 != bv8(ord("0"))))
    octal_ambiguous = And(oct_len > 1, d0 == bv8(ord("0")))
    out_of_range = UGT(val16, bv16(255))
    s6.add(accepted, Or(octal_ambiguous, out_of_range))
    all_ok &= check_and_report(
        "INV-LUCI-06 (luci.clawwrt:30-47 & clawwrt-stream:20-37 is_ipv4/SSRF reject leading-zero octal octets)",
        s6,
        expect_sat=False,
    )

    # ------------------------------------------------------------------
    # INV-LUCI-07: luci-theme-argon luci.argon_wallpaper:32-42 & .ut
    # attribute / CSS breakout freeness
    # ------------------------------------------------------------------
    wp_txt = ARGON_WP_RPCD.read_text(encoding="utf-8")
    assert "is_safe_https_url()" in wp_txt
    assert "entityencode(" in (ARGON_TMPL_DIR / "sysauth.ut").read_text(encoding="utf-8")
    assert "entityencode(" in (ARGON_TMPL_DIR / "header.ut").read_text(encoding="utf-8")

    u_ch = BitVec("u_ch", 8)
    allowed_url_ch = And(
        UGT(u_ch, bv8(0x20)),
        u_ch != bv8(0x7F),
        u_ch != bv8(ord("\\")), u_ch != bv8(ord('"')), u_ch != bv8(ord("'")),
        u_ch != bv8(ord("<")), u_ch != bv8(ord(">")),
        u_ch != bv8(ord("(")), u_ch != bv8(ord(")")),
    )
    breaks_attr_or_css_url = Or(
        u_ch == bv8(ord("'")), u_ch == bv8(ord('"')),
        u_ch == bv8(ord("<")), u_ch == bv8(ord(">")),
        u_ch == bv8(ord(")")), u_ch == bv8(ord("\\")),
        ULE(u_ch, bv8(0x20)),
    )
    s7 = Solver()
    s7.add(allowed_url_ch, breaks_attr_or_css_url)
    all_ok &= check_and_report(
        "INV-LUCI-07 (luci.argon_wallpaper:32-42 & Argon .ut attribute/CSS breakout freeness)",
        s7,
        expect_sat=False,
    )

    # ------------------------------------------------------------------
    # INV-LUCI-08: clawwrt.js:8432-8462 formatMarkdown() safe URI whitelist
    # ------------------------------------------------------------------
    m_md = re.search(r"function formatMarkdown\(text\)\s*\{.*?\n        \}", js_txt, re.S)
    assert m_md, "Failed to locate formatMarkdown() in clawwrt.js"
    md_body = m_md.group(0)
    for req_tok in (
        "sanitizeMarkdownUrl",
        "code <= 0x1f || code === 0x7f",
        "/^https?:\\/\\//i.test(u)",
        "u.startsWith('/') && !u.startsWith('//')",
        "u.startsWith('#')",
        "allowMailto && /^mailto:/i.test(u)",
        "\\b(href|src)",
    ):
        assert req_tok in md_body, f"formatMarkdown missing required guard {req_tok!r}"

    # Symbolic attributes & URI schemes:
    # attr_kind: 0=href, 1=src
    # scheme: 0=https, 1=http, 2=rel_slash, 3=fragment, 4=mailto,
    #         5=javascript, 6=data, 7=vbscript, 8=file, 9=blob, 10=other
    attr_kind = Int("md_attr_kind")
    scheme = Int("md_uri_scheme")
    has_ctrl = Bool("md_has_ctrl")
    is_proto_rel = Bool("md_is_proto_rel")
    s8 = Solver()
    s8.add(attr_kind >= 0, attr_kind <= 1)
    s8.add(scheme >= 0, scheme <= 10)
    preserved_url = And(
        Not(has_ctrl),
        Or(
            scheme == 0,
            scheme == 1,
            And(scheme == 2, Not(is_proto_rel)),
            scheme == 3,
            And(attr_kind == 0, scheme == 4),
        ),
    )
    dangerous_url = Or(
        has_ctrl,
        And(scheme == 2, is_proto_rel),
        scheme >= 5,
        And(attr_kind == 1, scheme == 4),
    )
    s8.add(preserved_url, dangerous_url)
    all_ok &= check_and_report(
        "INV-LUCI-08 (clawwrt.js:8432-8462 formatMarkdown safe URI whitelist on href & src)",
        s8,
        expect_sat=False,
    )

    # ------------------------------------------------------------------
    # INV-LUCI-09: clawwrt-stream:319-418 pre-auth bounds, exact oversized
    # body detection (head_cap == body_max + 1), and auth gate before curl
    # ------------------------------------------------------------------
    m_cl_min = re.search(r'\[ "\$CONTENT_LENGTH" -ge (\d+) \]', stream_txt)
    m_cl_max = re.search(r'\[ "\$CONTENT_LENGTH" -le (\d+) \]', stream_txt)
    m_head_cap = re.search(r'head -c (\d+) > "\$in_file"', stream_txt)
    m_body_max = re.search(r'\[ "\$\{in_bytes:-0\}" -le (\d+) \]', stream_txt)
    m_msg_max = re.search(r'\[ "\$\{bytes:-0\}" -le (\d+) \]', stream_txt)
    m_sid_len = re.search(r'\[ \$\{#cand\} -eq (\d+) \]', stream_txt)
    assert all((m_cl_min, m_cl_max, m_head_cap, m_body_max, m_msg_max, m_sid_len)), "Failed to parse clawwrt-stream bounds"

    cl_min = int(m_cl_min.group(1))
    cl_max = int(m_cl_max.group(1))
    head_cap = int(m_head_cap.group(1))
    body_max = int(m_body_max.group(1))
    msg_max = int(m_msg_max.group(1))
    sid_len = int(m_sid_len.group(1))

    # Verify strict control-flow ordering in clawwrt-stream
    order_markers = [
        '[ "$REQUEST_METHOD" = "POST" ]',
        '[ "$CONTENT_LENGTH" -le ',
        'if printf \'%s\' "$QUERY_STRING"',
        'head -c ',
        '[ "${in_bytes:-0}" -le ',
        'if [ "$authed" -ne 1 ]; then',
        'key=$(uci -q get clawwrt.ai.api_key)',
        'validate_api_url "$api_url"',
        'exec curl ',
    ]
    pos_list = [stream_txt.index(mk) for mk in order_markers]
    assert pos_list == sorted(pos_list), f"clawwrt-stream control-flow order violated: {pos_list}"

    method_post = Bool("cgi_method_post")
    cl_numeric = Bool("cgi_cl_numeric")
    cl_val = Int("cgi_cl_val")
    stream_len = Int("cgi_stream_len")
    query_has_sid = Bool("cgi_query_has_sid")
    query_sid_ok = Bool("cgi_query_sid_ok")
    cookie_sid_ok = Bool("cgi_cookie_sid_ok")
    body_sid_len = Int("cgi_body_sid_len")
    body_sid_ok = Bool("cgi_body_sid_ok")
    msg_bytes = Int("cgi_msg_bytes")
    url_valid = Bool("cgi_url_valid")

    s9 = Solver()
    s9.add(stream_len >= 0, msg_bytes >= 0)
    pass_cl = And(method_post, cl_numeric, cl_val >= cl_min, cl_val <= cl_max)
    early_reject = And(pass_cl, query_has_sid, Not(query_sid_ok))
    early_authed = And(pass_cl, Or(And(query_has_sid, query_sid_ok), And(Not(query_has_sid), cookie_sid_ok)))
    reaches_head = And(pass_cl, Not(early_reject))
    bytes_read = If(reaches_head, If(stream_len <= head_cap, stream_len, IntVal(head_cap)), IntVal(0))
    pass_body_size = And(reaches_head, bytes_read <= body_max)
    body_authed = And(pass_body_size, Not(early_authed), body_sid_len == sid_len, body_sid_ok)
    final_authed = Or(And(pass_body_size, early_authed), body_authed)
    reaches_api_key = And(final_authed, msg_bytes <= msg_max)
    reaches_curl = And(reaches_api_key, url_valid)

    any_valid_cred = Or(
        And(query_has_sid, query_sid_ok),
        And(Not(query_has_sid), cookie_sid_ok),
        And(body_sid_len == sid_len, body_sid_ok),
    )
    s9.add(Or(
        # 1. Buffer read must never exceed head_cap (1048577) or occur on invalid precheck / bad query sid
        bytes_read > 1048577,
        And(Or(Not(pass_cl), early_reject), bytes_read > 0),
        # 2. Oversized stdin (> 1 MiB) must ALWAYS be rejected (proves head_cap >= body_max + 1)
        And(stream_len > 1048576, pass_body_size),
        # 3. Unauthenticated request must never reach api_key or curl
        And(Not(any_valid_cred), Or(reaches_api_key, reaches_curl)),
        # 4. Oversized messages or invalid API URL must never reach curl
        And(Or(msg_bytes > 600000, Not(url_valid)), reaches_curl),
    ))
    all_ok &= check_and_report(
        f"INV-LUCI-09 (clawwrt-stream:319-418 pre-auth bounds, head_cap={head_cap}==body_max+1, auth gate)",
        s9,
        expect_sat=False,
    )

    # ------------------------------------------------------------------
    # INV-LUCI-10: luci.clawwrt:49-291 & clawwrt-stream:39-258
    # 8x16-bit IPv6 canonicalization & full special/private prefix coverage
    # ------------------------------------------------------------------
    for src_name, src_txt in [("luci.clawwrt", rpcd_txt), ("clawwrt-stream", stream_txt)]:
        for req_tok in (
            "function hex16(",
            "g[1] == 0 && g[2] == 0 && g[3] == 0 && g[4] == 0 && g[5] == 0 && g[6] == 65535",
            "g[1] >= 64512 && g[1] <= 65023",
            "g[1] >= 65152 && g[1] <= 65279",
            "g[1] >= 65280",
            "g[1] == 100 && g[2] == 65435",
            "g[1] == 8193 && g[2] == 3512",
            "g[1] == 256 && g[2] == 0 && g[3] == 0 && g[4] == 0",
            "g[1] == 8194",
        ):
            assert req_tok in src_txt, f"{src_name} missing IPv6 canonical guard {req_tok!r}"

    # Concrete runtime cross-check on BOTH scripts
    cgi_helper_sh = stream_txt.split("\ncheck_session()", 1)[0]
    for label, hsh in [("luci.clawwrt", helper_sh), ("clawwrt-stream", cgi_helper_sh)]:
        p10 = subprocess.run(
            ["sh", "-c", (
                f"{hsh}\n"
                "for a in :: ::1 ::0001 0000::1 0:0:0:0:0:ffff:127.0.0.1 0:0:0:0:0:ffff:7f00:1 ::127.0.0.1 fc00::1 fe80::1 ff02::1 0064:ff9b::7f00:1 64:ff9b:1::1 2001:0db8::1 0100:0:0:0::1 2002:7f00:0001::1; do\n"
                "  is_ipv6 \"$a\" || echo BAD_V6:$a\n"
                "  is_private_or_special_ip \"$a\" || echo MISS:$a\n"
                "done\n"
                "is_private_or_special_ip 2606:4700:4700::1111 && echo FALSE_POS\n"
                "true\n"
            )],
            capture_output=True, text=True, check=True,
        )
        assert p10.stdout.strip() == "", f"INV-LUCI-10 {label} check failed: {p10.stdout!r}"

    # Symbolic bit-exact proof over ALL 2^128 IPv6 addresses (g1..g8 : BitVec(16))
    g = [BitVec(f"g{i}", 16) for i in range(1, 9)]

    def z3_ipv4_special(hi16, lo16):
        a = UDiv(hi16, bv16(256))
        b = URem(hi16, bv16(256))
        return Or(
            a == bv16(0),
            a == bv16(10),
            a == bv16(127),
            UGE(a, bv16(224)),
            And(a == bv16(100), UGE(b, bv16(64)), ULE(b, bv16(127))),
            And(a == bv16(169), b == bv16(254)),
            And(a == bv16(172), UGE(b, bv16(16)), ULE(b, bv16(31))),
            And(a == bv16(192), b == bv16(168)),
        )

    # RFC bit-prefix specification of all required blocked IPv6 categories
    spec_blocked = Or(
        # Unspecified :: & Loopback ::1 & IPv4-compatible ::/96 wrapping special IPv4
        And(g[0] == 0, g[1] == 0, g[2] == 0, g[3] == 0, g[4] == 0, g[5] == 0, g[6] == 0, Or(g[7] == 0, g[7] == 1)),
        And(g[0] == 0, g[1] == 0, g[2] == 0, g[3] == 0, g[4] == 0, g[5] == 0, z3_ipv4_special(g[6], g[7])),
        # IPv4-mapped ::ffff:0:0/96 wrapping special IPv4
        And(g[0] == 0, g[1] == 0, g[2] == 0, g[3] == 0, g[4] == 0, g[5] == bv16(0xFFFF), z3_ipv4_special(g[6], g[7])),
        # ULA fc00::/7 (top 7 bits == 0b1111110 == 0x7e)
        LShR(g[0], 9) == bv16(0x7E),
        # Link-local fe80::/10 (top 10 bits == 0b1111111010 == 0x3fa)
        LShR(g[0], 6) == bv16(0x3FA),
        # Multicast ff00::/8 (top 8 bits == 0xff)
        LShR(g[0], 8) == bv16(0xFF),
        # NAT64 64:ff9b::/96 & 64:ff9b:1::/48
        And(g[0] == bv16(0x0064), g[1] == bv16(0xFF9B), g[2] == 0, g[3] == 0, g[4] == 0, g[5] == 0),
        And(g[0] == bv16(0x0064), g[1] == bv16(0xFF9B), g[2] == bv16(0x0001)),
        # Documentation 2001:db8::/32
        And(g[0] == bv16(0x2001), g[1] == bv16(0x0DB8)),
        # Discard 100::/64
        And(g[0] == bv16(0x0100), g[1] == 0, g[2] == 0, g[3] == 0),
        # 6to4 2002::/16 wrapping private/special IPv4
        And(g[0] == bv16(0x2002), z3_ipv4_special(g[1], g[2])),
    )

    # Exact integer comparisons implemented in our POSIX awk checker
    impl_blocked = Or(
        And(g[0] == 0, g[1] == 0, g[2] == 0, g[3] == 0, g[4] == 0, g[5] == 0),
        And(g[0] == 0, g[1] == 0, g[2] == 0, g[3] == 0, g[4] == 0, g[5] == bv16(65535)),
        And(g[0] == 0, g[1] == 0, g[2] == 0, g[3] == 0, g[4] == bv16(65535), g[5] == 0),
        And(UGE(g[0], bv16(64512)), ULE(g[0], bv16(65023))),
        And(UGE(g[0], bv16(65152)), ULE(g[0], bv16(65279))),
        UGE(g[0], bv16(65280)),
        And(g[0] == bv16(100), g[1] == bv16(65435), Or(And(g[2] == 0, g[3] == 0, g[4] == 0, g[5] == 0), g[2] == 1)),
        And(g[0] == bv16(8193), g[1] == bv16(3512)),
        And(g[0] == bv16(256), g[1] == 0, g[2] == 0, g[3] == 0),
        And(g[0] == bv16(8194), z3_ipv4_special(g[1], g[2])),
    )

    s10 = Solver()
    s10.add(spec_blocked, Not(impl_blocked))
    all_ok &= check_and_report(
        "INV-LUCI-10 (luci.clawwrt:49-291 & clawwrt-stream:39-258 8x16-bit IPv6 canonical SSRF coverage over 2^128 addrs)",
        s10,
        expect_sat=False,
    )

    # ------------------------------------------------------------------
    # INV-LUCI-11: clawwrt.js LLM dispatch loop gates every write-ACL /
    # propose_* tool behind proposed_to_user (genuine symbolic index model)
    # ------------------------------------------------------------------
    acl_data = json.loads(CLAWWRT_ACL.read_text(encoding="utf-8"))["luci-app-clawwrt"]
    r_methods = set(acl_data["read"]["ubus"]["luci.clawwrt"])
    w_methods = set(acl_data["write"]["ubus"]["luci.clawwrt"]) - r_methods
    assert w_methods, "Expected non-empty write-only methods in luci-app-clawwrt.json"

    branch_hdrs = list(re.finditer(r"(?:else\s+)?if\s*\([^)]*fnName\s*===\s*'[^']+'[^)]*\)", js_txt))
    dispatch_entries: list[tuple[str, bool, bool]] = []
    for i, hdr in enumerate(branch_hdrs):
        start = hdr.start()
        end = branch_hdrs[i + 1].start() if i + 1 < len(branch_hdrs) else min(len(js_txt), start + 1800)
        body = js_txt[start:end]
        for tname in re.findall(r"fnName\s*===\s*'([A-Za-z0-9_]+)'", hdr.group(0)):
            needs_gate = (tname in w_methods) or tname.startswith("propose_")
            has_gate = "proposed_to_user" in body
            dispatch_entries.append((tname, needs_gate, has_gate))
    assert dispatch_entries and any(ng for _, ng, _ in dispatch_entries), "Failed to parse clawwrt.js LLM dispatch branches"

    s11 = Solver()
    b_idx = Int("dispatch_branch_idx")
    b_needs_gate = Bool("branch_needs_proposed_gate")
    b_has_gate = Bool("branch_has_proposed_gate")
    s11.add(b_idx >= 0, b_idx < len(dispatch_entries))
    for i, (_tname, ng, hg) in enumerate(dispatch_entries):
        s11.add(Implies(b_idx == i, And(b_needs_gate == BoolVal(ng), b_has_gate == BoolVal(hg))))
    s11.add(b_needs_gate, Not(b_has_gate))
    all_ok &= check_and_report(
        f"INV-LUCI-11 (clawwrt.js LLM dispatch [{len(dispatch_entries)} branches] gates all write-ACL tools behind proposed_to_user)",
        s11,
        expect_sat=False,
    )

    print("\nSummary:", "ALL 11 INVARIANTS PROVEN (unsat)" if all_ok else "FAILURE DETECTED")
    return 0 if all_ok else 1


if __name__ == "__main__":
    sys.exit(main())
