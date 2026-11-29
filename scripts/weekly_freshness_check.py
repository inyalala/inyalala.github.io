#!/usr/bin/env python3
"""Read-only weekly freshness and integrity check across Dr. Nyalala's 3-site ecosystem."""

from __future__ import annotations

import datetime as dt
import json
import subprocess
import urllib.request
from pathlib import Path

PERSONAL_ROOT = Path(__file__).resolve().parents[1]
TEACHING_ROOT = Path(r"c:\Users\Prof\Documents\iitmz-teaching-site")
SAAIL_ROOT = Path(r"C:\Users\Prof\Documents\saaillab.github.io")
EAT = dt.timezone(dt.timedelta(hours=3))


def main() -> int:
    today_eat = dt.datetime.now(EAT).date().isoformat()
    print(f"=== WEEKLY FRESHNESS AUDIT ({today_eat} EAT) ===")
    issues = 0

    # 1. Personal site news.json checks
    news_path = PERSONAL_ROOT / "src" / "data" / "news.json"
    news_items = json.loads(news_path.read_text(encoding="utf-8"))["items"]
    seen_imgs: set[str] = set()
    for idx, item in enumerate(news_items):
        if idx > 0 and item["date"] > news_items[idx - 1]["date"]:
            print(f"[FAIL] news.json out of descending order at index {idx}: {item['id']} ({item['date']})")
            issues += 1
        img = item.get("image")
        if img:
            if img in seen_imgs:
                print(f"[FAIL] duplicate news image: {img} ({item['id']})")
                issues += 1
            seen_imgs.add(img)
            disk_img = PERSONAL_ROOT / "public" / img.lstrip("/")
            if not disk_img.exists():
                print(f"[FAIL] missing news image on disk: {disk_img}")
                issues += 1
        hl = item.get("headline", "").lower()
        if ("attending" in hl or "upcoming" in hl) and item["date"] < today_eat:
            print(f"[WARN/FAIL] Past upcoming-tense news item needs rollover: {item['id']} ({item['date']})")
            issues += 1
    print(f"[OK] news.json: {len(news_items)} entries checked, {len(seen_imgs)} unique images.")

    # 2. Scholar metrics freshness & parity
    m_personal = json.loads((PERSONAL_ROOT / "src" / "data" / "scholar-metrics.json").read_text(encoding="utf-8"))
    print(f"[INFO] Personal scholar metrics ({m_personal['updatedAt']}): citations={m_personal['citations']}, since2021={m_personal.get('citationsSince2021')}, h={m_personal['hIndex']}, i10={m_personal['i10Index']}")
    if SAAIL_ROOT.exists():
        m_saail = json.loads((SAAIL_ROOT / "src" / "data" / "scholar-metrics.json").read_text(encoding="utf-8"))
        if m_personal["citations"] != m_saail["citations"]:
            print(f"[FAIL] Scholar citation mismatch: personal={m_personal['citations']} vs saail={m_saail['citations']}")
            issues += 1
        else:
            print(f"[OK] Scholar citation parity confirmed across personal & SAAIL ({m_personal['citations']}).")

    # 3. Live OpenAlex read-only check
    try:
        req = urllib.request.Request(
            "https://api.openalex.org/authors/A5013656785?select=works_count,cited_by_count,updated_date",
            headers={"User-Agent": "mailto:innocent@iitmz.ac.in"},
        )
        with urllib.request.urlopen(req, timeout=8) as r:
            oa = json.loads(r.read().decode("utf-8"))
        print(f"[OK] OpenAlex A5013656785: works={oa.get('works_count')}, cited_by={oa.get('cited_by_count')}, updated={oa.get('updated_date')}")
    except Exception as exc:
        print(f"[INFO] OpenAlex check skipped: {exc}")

    # 4. Read-only Abacus visitor counter check (/get never increments)
    try:
        with urllib.request.urlopen("https://abacus.jasoncameron.dev/get/inyalala.github.io/total-v2", timeout=8) as r:
            ab = json.loads(r.read().decode("utf-8"))
        val = int(ab.get("value", 0))
        print(f"[OK] Total Visitors live counter: {2000 + val} (2000 + {val})")
    except Exception as exc:
        print(f"[INFO] Abacus check skipped: {exc}")

    # 5. Teaching portal week counts & clean repo status
    if TEACHING_ROOT.exists():
        for cid in ["z5007", "dm-scale"]:
            cdir = TEACHING_ROOT / "courses" / cid
            pdfs = list(cdir.rglob("*.pdf"))
            nbs = list(cdir.rglob("*.ipynb"))
            print(f"[OK] Teaching {cid}: {len(pdfs)} PDFs, {len(nbs)} notebooks")
        st = subprocess.check_output(["git", "-C", str(TEACHING_ROOT), "status", "-s"], text=True).strip()
        print(f"[INFO] iitmz-teaching-site git dirty lines: {len(st.splitlines()) if st else 0}")

    print("=== SUMMARY ===")
    if issues:
        print(f"FAILED with {issues} issue(s).")
        return 1
    print("PASS: 0 issues detected.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
