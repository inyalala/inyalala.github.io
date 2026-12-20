#!/usr/bin/env python3
"""Submit updated URLs from dist/sitemap.xml (or CLI args) to IndexNow."""

import json
import sys
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

HOST = "inyalala.github.io"
KEY = "7f4c9a2e8b1d4e6f903a5c7e2b8d1f4a"
KEY_LOCATION = f"https://{HOST}/{KEY}.txt"
ENDPOINT = "https://api.indexnow.org/indexnow"
MAX_URLS = 100


def load_sitemap_urls(sitemap_path: Path) -> list[str]:
    if not sitemap_path.exists():
        raise FileNotFoundError(f"Sitemap not found at {sitemap_path}")
    tree = ET.parse(sitemap_path)
    root = tree.getroot()
    ns = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    urls = [el.text.strip() for el in root.findall(".//sm:loc", ns) if el.text]
    return urls[:MAX_URLS]


def main() -> int:
    cli_urls = [u.strip() for u in sys.argv[1:] if u.strip().startswith(f"https://{HOST}/")]
    if cli_urls:
        url_list = cli_urls[:MAX_URLS]
    else:
        sitemap_path = Path(__file__).resolve().parent.parent / "dist" / "sitemap.xml"
        url_list = load_sitemap_urls(sitemap_path)

    if not url_list:
        print("No URLs to submit.")
        return 1

    payload = json.dumps(
        {
            "host": HOST,
            "key": KEY,
            "keyLocation": KEY_LOCATION,
            "urlList": url_list,
        }
    ).encode("utf-8")

    req = urllib.request.Request(
        ENDPOINT,
        data=payload,
        headers={
            "Content-Type": "application/json; charset=utf-8",
            "User-Agent": "InyalalaAcademicSite/1.0 (innocent@iitmz.ac.in)",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            print(f"IndexNow HTTP {resp.status}: submitted {len(url_list)} URLs for {HOST}")
            for u in url_list:
                print(f"  - {u}")
            return 0
    except urllib.error.HTTPError as err:
        body = err.read().decode("utf-8", errors="replace").strip()
        print(f"IndexNow HTTP {err.code}: {body or err.reason}")
        return 1
    except urllib.error.URLError as err:
        print(f"IndexNow network error: {err.reason}")
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
