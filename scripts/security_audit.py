#!/usr/bin/env python3
"""Static security hardening gate for inyalala.github.io."""

from __future__ import annotations

import datetime as dt
import glob
import os
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "src"
DIST = ROOT / "dist"
PUBLIC = ROOT / "public"
WORKFLOWS = ROOT / ".github" / "workflows"

# External academic hosts verified to have no valid TLS certificate (e.g., hostname mismatch).
HTTP_ALLOWLIST = (
    "http://www.w3.org/",
    "http://www.sitemaps.org/",
    "http://purl.org/",
    "http://search.yahoo.com/mrss/",
    "http://www.mmds.org",
    "http://localhost",
    "http://127.0.0.1",
)

DANGEROUS_SINKS_RE = re.compile(
    r"\b(innerHTML|outerHTML|insertAdjacentHTML|document\.write|eval\s*\(|new\s+Function)\b"
)
INLINE_HANDLER_RE = re.compile(
    r'\bon(click|load|error|mouseover|focus|submit|change|input|keydown|keyup)\s*=',
    re.IGNORECASE,
)
RAW_JSONLD_RE = re.compile(r"set:html\s*=\s*\{\s*JSON\.stringify\s*\(")
HTTP_URL_RE = re.compile(r"http://[^\s'\"<>]+")


def main() -> int:
    issues: list[str] = []

    # 1. Scan src/ for DOM XSS sinks, inline handlers, raw JSON-LD, target=_blank rel, plaintext http://
    for fp_str in sorted(glob.glob(str(SRC / "**" / "*.*"), recursive=True)):
        fp = Path(fp_str)
        if fp.suffix not in {".astro", ".ts", ".js", ".mjs", ".css"}:
            continue
        rel = fp.relative_to(ROOT).as_posix()
        txt = fp.read_text(encoding="utf-8", errors="ignore")
        lines = txt.splitlines()

        for idx, line in enumerate(lines, 1):
            m = DANGEROUS_SINKS_RE.search(line)
            if m:
                issues.append(f"[SINK] {rel}:{idx}: {m.group(0)} -> {line.strip()[:120]}")

            if fp.suffix == ".astro":
                mh = INLINE_HANDLER_RE.search(line)
                if mh:
                    issues.append(f"[INLINE_EVENT] {rel}:{idx}: {mh.group(0)} -> {line.strip()[:120]}")

                mj = RAW_JSONLD_RE.search(line)
                if mj:
                    issues.append(f"[RAW_JSONLD] {rel}:{idx}: use safeJsonLd() instead of JSON.stringify()")

                if 'target="_blank"' in line or "target='_blank'" in line:
                    ctx = " ".join(lines[max(0, idx - 2) : min(len(lines), idx + 4)])
                    if "noopener" not in ctx or "noreferrer" not in ctx:
                        issues.append(f"[TABNABBING] {rel}:{idx}: target=_blank missing noopener noreferrer")

            for mu in HTTP_URL_RE.finditer(line):
                url = mu.group(0)
                if not any(url.startswith(ok) for ok in HTTP_ALLOWLIST):
                    issues.append(f"[HTTP_URL] {rel}:{idx}: plaintext URL {url}")

    # 2. Verify astro.config.mjs does not bind dev server to all interfaces
    astro_cfg = (ROOT / "astro.config.mjs").read_text(encoding="utf-8")
    if re.search(r"\bhost\s*:\s*true\b", astro_cfg):
        issues.append("[DEV_BIND] astro.config.mjs exposes server.host: true")

    # 3. Verify RFC 9116 security.txt exists with valid future Expires
    sec_txt = PUBLIC / ".well-known" / "security.txt"
    if not sec_txt.exists():
        issues.append("[SECURITY_TXT] Missing public/.well-known/security.txt")
    else:
        st_content = sec_txt.read_text(encoding="utf-8")
        if "Contact:" not in st_content:
            issues.append("[SECURITY_TXT] Missing Contact: field")
        em = re.search(r"^Expires:\s*(\S+)", st_content, re.MULTILINE)
        if not em:
            issues.append("[SECURITY_TXT] Missing Expires: field")
        else:
            try:
                exp = dt.datetime.fromisoformat(em.group(1).replace("Z", "+00:00"))
                if exp <= dt.datetime.now(dt.timezone.utc):
                    issues.append(f"[SECURITY_TXT] Expired timestamp: {em.group(1)}")
            except ValueError:
                issues.append(f"[SECURITY_TXT] Invalid ISO Expires timestamp: {em.group(1)}")

    # 4. Verify built dist/index.html contains CSP and Referrer meta tags
    dist_idx = DIST / "index.html"
    if dist_idx.exists():
        html = dist_idx.read_text(encoding="utf-8", errors="ignore")
        if 'http-equiv="Content-Security-Policy"' not in html:
            issues.append("[CSP] Missing Content-Security-Policy meta tag in dist/index.html")
        if "frame-ancestors" in html.lower() and "content-security-policy" in html.lower():
            m_csp = re.search(r'<meta[^>]+http-equiv="Content-Security-Policy"[^>]+content="([^"]*)"', html, re.I)
            if m_csp and "frame-ancestors" in m_csp.group(1).lower():
                issues.append("[CSP] frame-ancestors is ignored inside <meta> CSP; remove it")
        if 'name="referrer"' not in html:
            issues.append("[REFERRER] Missing referrer meta tag in dist/index.html")
    else:
        issues.append("[BUILD] Missing dist/index.html (run npm run build first)")

    # 5. Verify GitHub Actions workflows have no ${{ interpolation inside github-script script: blocks
    if WORKFLOWS.exists():
        for wf in sorted(WORKFLOWS.glob("*.yml")):
            wtxt = wf.read_text(encoding="utf-8")
            rel = wf.relative_to(ROOT).as_posix()
            if "actions/github-script" in wtxt:
                m_scr = re.search(r"script:\s*\|(.*)", wtxt, re.S)
                if m_scr and "${{" in m_scr.group(1):
                    issues.append(f"[GHA_INJECTION] {rel}: found ${{{{ interpolation inside github-script block")

    print("=== SECURITY HARDENING AUDIT ===")
    if issues:
        for item in issues:
            print("  FAIL:", item)
        print(f"FAILED: {len(issues)} security finding(s).")
        return 1
    print("PASS: 0 security findings.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
