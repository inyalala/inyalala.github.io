#!/usr/bin/env python3
"""Read-only CLI report of live Abacus page views and link click telemetry."""

from __future__ import annotations

import json
import urllib.request

NAMESPACE = "inyalala.github.io"
BASE = f"https://abacus.jasoncameron.dev/get/{NAMESPACE}"

PAGE_KEYS = [
    ("pv-writing-abcs-of-ai-in-agriculture", "ABCs of AI in Agriculture", "/writing/abcs-of-ai-in-agriculture/"),
    ("pv-writing-adapting-ai-resource-constrained-africa", "Adapting AI for Resource Constraints", "/writing/adapting-ai-resource-constrained-africa/"),
    ("pv-writing-student-skills-age-of-ai-careers", "Student Skills in the Age of AI", "/writing/student-skills-age-of-ai-careers/"),
    ("pv-writing-accuracy-mirages-field-agricultural-ai", "Accuracy Mirages in Field Ag AI", "/writing/accuracy-mirages-field-agricultural-ai/"),
    ("pv-writing-kiunguja-swahili-coastal-dialect-nlp", "Kiunguja Swahili Dialect NLP", "/writing/kiunguja-swahili-coastal-dialect-nlp/"),
    ("pv-writing-overleaf-latex-citation-starter-guide", "Overleaf & BibTeX Starter Guide", "/writing/overleaf-latex-citation-starter-guide/"),
    ("pv-writing-visiting-iit-madras-zanzibar-guide", "Visiting IIT Madras Zanzibar Guide", "/writing/visiting-iit-madras-zanzibar-guide/"),
    ("pv-writing-zanzibar-seaweed-blue-economy-field-notes", "Zanzibar Seaweed Field Notes", "/writing/zanzibar-seaweed-blue-economy-field-notes/"),
    ("pv-home", "Home Monograph", "/"),
    ("pv-sw", "Kiswahili Home", "/sw/"),
    ("pv-publications", "Publications Catalog", "/publications/"),
    ("pv-research", "Research Agenda", "/research/"),
    ("pv-courses", "Teaching & Courses Hub", "/courses/"),
    ("pv-courses-z5007", "Z5007 Programming & DS", "/courses/z5007/"),
    ("pv-courses-z3003", "Z3003 Data Mining at Scale", "/courses/z3003/"),
    ("pv-writing", "Writing & Guides Index", "/writing/"),
    ("pv-news", "News & Talks Archive", "/news/"),
    ("pv-about", "Biography & Service", "/about/"),
    ("pv-media-kit", "Press & Media Kit", "/media-kit/"),
    ("pv-faq", "Frequently Asked Questions", "/faq/"),
    ("pv-work-with-me", "Collaborate & Supervision", "/work-with-me/"),
    ("pv-sw-work-with-me", "Swahili Collaborate", "/sw/work-with-me/"),
    ("pv-sw-media-kit", "Swahili Media Kit", "/sw/media-kit/"),
    ("pv-contact", "Contact", "/contact/"),
]

CLICK_KEYS = [
    ("clk-abcs-open", "Open ABCs of AI in Agriculture Link"),
    ("clk-abcs-ref", "ABCs Paper & Dataset Reference Clicks"),
    ("clk-abcs-concept", "ABCs A-Z Tile & Jump-Bar Clicks"),
    ("clk-paper-link", "Published Paper Links (DOI/PMLR/OpenReview)"),
    ("clk-teaching", "Teaching Portal CDN Links"),
    ("clk-saail", "SAAIL Lab Portal Links"),
    ("clk-scholar", "Google Scholar Profile Links"),
    ("clk-cv", "Full CV (Google Drive) Links"),
]


def get_count(key: str) -> int:
    try:
        req = urllib.request.Request(f"{BASE}/{key}", headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=8) as r:
            data = json.loads(r.read().decode("utf-8"))
        return int(data.get("value", 0))
    except Exception:
        return 0


def main() -> int:
    total_hits = get_count("total-v2")
    print(f"=== SITE TELEMETRY ({NAMESPACE}, READ-ONLY) ===")
    print(f"Total Site Visitors: {2000 + total_hits} (2000 base + {total_hits} live hits)\n")

    print(f"{'Page':40s} {'Route':48s} {'Views':>8s}")
    print("-" * 100)
    pv_rows = [(label, route, get_count(k)) for k, label, route in PAGE_KEYS]
    pinned = pv_rows[:1]
    rest = sorted(pv_rows[1:], key=lambda x: x[2], reverse=True)
    for label, route, cnt in pinned + rest:
        print(f"{label:40s} {route:48s} {cnt:8d}")

    print(f"\n{'Tracked Link Event':52s} {'Clicks':>8s}")
    print("-" * 62)
    clk_rows = sorted(((label, get_count(k)) for k, label in CLICK_KEYS), key=lambda x: x[1], reverse=True)
    for label, cnt in clk_rows:
        print(f"{label:52s} {cnt:8d}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
