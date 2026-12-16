#!/usr/bin/env python3
"""Weekly freshness, integrity audit, and optional Google Scholar sync across Dr. Nyalala's 3-site portfolio."""

from __future__ import annotations

import argparse
import datetime as dt
import json
import re
import subprocess
import urllib.request
from pathlib import Path

PERSONAL_ROOT = Path(__file__).resolve().parents[1]
TEACHING_ROOT = Path(r"c:\Users\Prof\Documents\iitmz-teaching-site")
SAAIL_ROOT = Path(r"C:\Users\Prof\Documents\saaillab.github.io")
EAT = dt.timezone(dt.timedelta(hours=3))
SCHOLAR_ID = "jYVzIZUAAAAJ"


def fetch_google_scholar() -> dict | None:
    """Fetch public Google Scholar summary metrics and per-paper citation counts without bypassing anti-bot checks."""
    url = f"https://scholar.google.com/citations?user={SCHOLAR_ID}&hl=en&cstart=0&pagesize=100"
    req = urllib.request.Request(
        url,
        headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"},
    )
    with urllib.request.urlopen(req, timeout=15) as r:
        html = r.read().decode("utf-8", errors="replace")
    if "captcha" in html.lower() or "sorry/index" in html.lower() or "gsc_rsb_std" not in html:
        return None
    nums = re.findall(r'class="gsc_rsb_std">(\d+)<', html)
    if len(nums) < 6:
        return None
    years = re.findall(r'class="gsc_g_t"[^>]*>(\d{4})<', html)
    ycnt = re.findall(r'class="gsc_g_al">(\d+)<', html)
    per_year = {y: int(c) for y, c in zip(years, ycnt)}
    rows = re.findall(
        r'<tr class="gsc_a_tr">.*?class="gsc_a_at">([^<]+)</a>.*?class="gsc_a_ac[^"]*"[^>]*>(\d*)</a>',
        html,
        re.S,
    )
    paper_cites = {re.sub(r"[^a-z0-9]+", "", t.lower())[:36]: (int(c) if c else 0) for t, c in rows}
    return {
        "citations": int(nums[0]),
        "citationsSince2021": int(nums[1]),
        "hIndex": int(nums[2]),
        "i10Index": int(nums[4]),
        "citationsPerYear": per_year,
        "paperCites": paper_cites,
    }


def sync_scholar_files(today_eat: str) -> int:
    print(f"=== GOOGLE SCHOLAR SYNC ({today_eat} EAT) ===")
    data = fetch_google_scholar()
    if not data:
        print("[SKIP] Google Scholar did not return public metrics (possibly rate-limited or gated).")
        return 1

    # 1. Update personal scholar-metrics.json
    pm_path = PERSONAL_ROOT / "src" / "data" / "scholar-metrics.json"
    pm = json.loads(pm_path.read_text(encoding="utf-8"))
    old_cites = pm["citations"]
    old_since = pm.get("citationsSince2021", 0)
    old_date = pm.get("updatedAt", "")
    pm["updatedAt"] = today_eat
    pm["citations"] = data["citations"]
    pm["citationsSince2021"] = data["citationsSince2021"]
    pm["hIndex"] = data["hIndex"]
    pm["i10Index"] = data["i10Index"]
    if data["citationsPerYear"]:
        pm["citationsPerYear"] = data["citationsPerYear"]
        pm["citationsPerYearExact"] = True
    pm_path.write_text(json.dumps(pm, indent=2) + "\n", encoding="utf-8")
    print(
        f"[SYNC] personal scholar-metrics.json: {old_cites} -> {pm['citations']} citations "
        f"(since 2021: {pm['citationsSince2021']}, h={pm['hIndex']}, i10={pm['i10Index']})"
    )

    # 2. Update per-paper citations in publications.json and prior-papers.json
    pubs_path = PERSONAL_ROOT / "src" / "data" / "publications.json"
    pubs_obj = json.loads(pubs_path.read_text(encoding="utf-8"))
    updated_papers = 0
    slug_to_cites: dict[str, int] = {}
    for p in pubs_obj["items"]:
        key = re.sub(r"[^a-z0-9]+", "", p["title"].lower())[:36]
        if key in data["paperCites"]:
            new_c = data["paperCites"][key]
            slug_to_cites[p["slug"]] = new_c
            old_c = p.get("citations", 0)
            if old_c != new_c:
                p["citations"] = new_c
                # Refresh hardcoded "NN+ Citations" / "(NN+ citations)" in status and tldr
                if p.get("status"):
                    p["status"] = re.sub(r"\b\d+\+ Citations\b", f"{new_c}+ Citations", p["status"])
                if p.get("tldr"):
                    p["tldr"] = re.sub(r"\b\d+\+ citations\b", f"{new_c}+ citations", p["tldr"])
                updated_papers += 1
    pubs_path.write_text(json.dumps(pubs_obj, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"[SYNC] publications.json: updated per-paper citations on {updated_papers} works.")

    prior_path = PERSONAL_ROOT / "src" / "data" / "prior-papers.json"
    if prior_path.exists():
        prior_obj = json.loads(prior_path.read_text(encoding="utf-8"))
        prior_items = prior_obj.get("items", prior_obj) if isinstance(prior_obj, dict) else prior_obj
        prior_updated = 0
        if isinstance(prior_items, list):
            for it in prior_items:
                if isinstance(it, dict) and it.get("slug") in slug_to_cites:
                    nc = slug_to_cites[it["slug"]]
                    if "citations" in it and it["citations"] != nc:
                        it["citations"] = nc
                        prior_updated += 1
                    if isinstance(it.get("status"), str):
                        it["status"] = re.sub(r"\b\d+\+ Citations\b", f"{nc}+ Citations", it["status"])
            prior_path.write_text(json.dumps(prior_obj, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
            print(f"[SYNC] prior-papers.json: updated {prior_updated} entries.")

    # 3. Sync SAAIL Lab repo files
    if SAAIL_ROOT.exists():
        sm_path = SAAIL_ROOT / "src" / "data" / "scholar-metrics.json"
        if sm_path.exists():
            sm = json.loads(sm_path.read_text(encoding="utf-8"))
            sm["updatedAt"] = today_eat
            sm["citations"] = data["citations"]
            sm["citationsSince2021"] = data["citationsSince2021"]
            sm["hIndex"] = data["hIndex"]
            sm["i10Index"] = data["i10Index"]
            sm_path.write_text(json.dumps(sm, indent=2) + "\n", encoding="utf-8")
            print(f"[SYNC] SAAIL scholar-metrics.json -> {sm['citations']}")

        old_fmt = f"{old_cites:,}"
        new_fmt = f"{data['citations']:,}"
        old_since_fmt = f"{old_since:,}"
        new_since_fmt = f"{data['citationsSince2021']:,}"
        for rel in ("public/i18n/sw-full.json", "public/llms.txt"):
            fp = SAAIL_ROOT / rel
            if fp.exists():
                txt = fp.read_text(encoding="utf-8")
                txt2 = txt.replace(f"{old_fmt} Google Scholar citations", f"{new_fmt} Google Scholar citations")
                txt2 = txt2.replace(f"nukuu {old_fmt} za Google Scholar", f"nukuu {new_fmt} za Google Scholar")
                txt2 = re.sub(
                    r"Scholar Metrics \(updated [^)]+\)\*\*: [\d,]+ citations \([\d,]+ since 2021\)",
                    f"Scholar Metrics (updated {today_eat})**: {new_fmt} citations ({new_since_fmt} since 2021)",
                    txt2,
                )
                if txt2 != txt:
                    fp.write_text(txt2, encoding="utf-8")
                    print(f"[SYNC] SAAIL {rel} updated to {new_fmt}.")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Weekly freshness audit and optional Scholar sync.")
    parser.add_argument(
        "--sync-scholar",
        action="store_true",
        help="Fetch live Google Scholar totals and per-paper counts and sync personal + SAAIL Lab data files.",
    )
    args = parser.parse_args()

    today_eat = dt.datetime.now(EAT).date().isoformat()
    if args.sync_scholar:
        rc = sync_scholar_files(today_eat)
        if rc != 0:
            return rc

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
    print(
        f"[INFO] Personal scholar metrics ({m_personal['updatedAt']}): citations={m_personal['citations']}, "
        f"since2021={m_personal.get('citationsSince2021')}, h={m_personal['hIndex']}, i10={m_personal['i10Index']}"
    )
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
        print(
            f"[OK] OpenAlex A5013656785: works={oa.get('works_count')}, "
            f"cited_by={oa.get('cited_by_count')}, updated={oa.get('updated_date')}"
        )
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
