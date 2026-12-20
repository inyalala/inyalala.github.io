# Weekly Agricultural AI & Research Authority SEO Plan

Site: `https://inyalala.github.io/`
Owner: Innocent Nyalala, Assistant Professor of Data Science and AI, IIT Madras Zanzibar
Contact: `innocent@iitmz.ac.in`
Telemetry dashboard: `https://inyalala.github.io/analytics/`

## Editorial Strategy

Two content pillars alternate week by week so search traffic grows alongside academic reputation:

- **Pillar A: Agricultural AI and Research Authority.** Deep technical notes grounded in peer-reviewed SAAIL Lab studies, African crop pathology, coastal blue economy monitoring, edge deployment, and honest evaluation. These articles attract collaborators, grant reviewers, journalists, and global search traffic for Agricultural AI.
- **Pillar B: High-Share Student and Researcher Guides.** Practical step-by-step engineering tutorials solving gaps undergraduates, MTech, and PhD students face every week. These earn bookmarks, LinkedIn reposts, WhatsApp shares, and backlinks from teaching pages and student cohorts.

Live baseline as of 2026-12-20 shows the highest traction on practical engineering guidance: Adapting AI for Resource-Constrained Africa at 26 views and The ABCs of AI in Agriculture at 14 views.

## 12-Week Publishing Calendar

| Week | Target Date | Pillar | Proposed Article Title | Primary Search Keyword | Key Internal Links |
| ---: | --- | --- | --- | --- | --- |
| 1 | 2026-12-20 | B | Getting Started with GitHub and Git: A Practical Guide for Data Science and AI Students | how to use GitHub for students | Student Skills, Z5007, Overleaf Guide |
| 2 | 2026-12-27 | A | How to Split Agricultural Image Datasets Without Data Leakage | agricultural image dataset split leakage | Accuracy Mirages, ABCs of AI, DGS-Bench |
| 3 | 2027-01-03 | B | Quantizing Vision Models to INT8 ONNX for Android Phones | INT8 ONNX quantization Android | Adapting AI Guide, Z3003, ABCs of AI |
| 4 | 2027-01-10 | A | Measuring Cassava Disease Detection Beyond Headline Accuracy | cassava disease detection deep learning evaluation | Accuracy Mirages, ABCs of AI, Research Agenda |
| 5 | 2027-01-17 | B | Writing a Reproducible PyTorch Training Script That Reviewers Trust | reproducible PyTorch training template | GitHub Guide, Overleaf Guide, Z5007 |
| 6 | 2027-01-24 | A | Practical Computer Vision for Commodity Grading in East Africa | computer vision agricultural quality grading Africa | Zanzibar Field Notes, Accuracy Mirages, Research |
| 7 | 2027-01-31 | B | Evaluating LoRA and QLoRA Runs on a Single 16 GB GPU | QLoRA fine tuning 16GB GPU guide | Adapting AI Guide, Student Skills, Courses |
| 8 | 2027-02-07 | A | Why Random Splits Fail in Multi-Site Crop Pathology Benchmarks | deployment gap benchmark crop disease AI | Accuracy Mirages, ABCs of AI, Publications |
| 9 | 2027-02-14 | B | Python Environments with venv, uv, and requirements.txt Explained | Python virtual environment data science guide | GitHub Guide, Z5007, Student Skills |
| 10 | 2027-02-21 | A | Coastal Seaweed Monitoring With Computer Vision and Satellite Imagery | seaweed farming AI monitoring East Africa | Zanzibar Field Notes, Research Agenda, ABCs |
| 11 | 2027-02-28 | B | Reading a Machine Learning Paper in 30 Minutes for Thesis Literature Reviews | how to read machine learning papers students | Overleaf Guide, Student Skills, Z3003 |
| 12 | 2027-03-07 | A | Building Swahili Agricultural Advisory Tools Without Translationese | Swahili NLP agriculture advisory dataset | Kiunguja NLP, Adapting AI Guide, Work With Me |

## Per-Article SEO Checklist

Complete every check before pushing a new article:

1. **Title**: 50 to 70 characters where possible, front-loaded with the primary search topic and zero clickbait.
2. **Summary**: 140 to 160 characters containing the main keyword, concrete audience, and key takeaway.
3. **Frontmatter metadata**: Include `title`, `shortTitle`, `date`, `updated` when refreshed, `category`, `readingTime`, `summary`, `tags`, `keywords`, `image`, and descriptive `imageAlt` with license credit.
4. **URL slug**: Short, lowercase, hyphenated, keyword-focused, never changed after publishing.
5. **Hero image**: Real openly licensed photograph, cropped to 1200x750 WebP under 120 KB, with matching 480x300 thumbnail registered in `src/data/image-dimensions.json`.
6. **Structure**: Clear H2 headings answering specific questions readers search, one concise comparison or workflow table when helpful, copy-ready templates or code blocks, and short natural paragraphs.
7. **Internal links**: Link to at least 2 related guides on `/writing/`, 1 relevant course or research page, and 1 verified SAAIL Lab study when applicable.
8. **Writing quality**: Plain academic English, zero em-dashes, zero AI filler phrases, zero embargoed grant or project mentions, and `innocent@iitmz.ac.in` as the sole faculty email.
9. **Swahili index**: Add a matching metadata entry in `src/pages/sw/writing/index.astro`.

## Weekly Distribution & Technical Loop

1. **Publish and verify**: Run `npm run build`, `python scripts/security_audit.py`, and `python scripts/audit_sites.py` with zero errors before pushing to `main`.
2. **Ping IndexNow**: Run `python scripts/ping_indexnow.py <new-article-url> https://inyalala.github.io/writing/ https://inyalala.github.io/` about 2 minutes after GitHub Pages deploys.
3. **Share natively**: Post a concise 4 to 6 line summary on LinkedIn and X ending with the article URL, plus share directly in relevant student or researcher WhatsApp groups.
4. **Track results weekly**: Check `https://inyalala.github.io/analytics/` for views, link clicks, likes, and platform shares. Export CSV monthly to spot which topics earn the highest click and share rates.
5. **Check Google Search Console**: Verify `https://inyalala.github.io/` using an HTML verification meta tag in `src/layouts/BaseLayout.astro`, submit `https://inyalala.github.io/sitemap.xml`, and review top queries, impressions, click-through rate, and average rank every Monday.
6. **Quarterly refresh**: Update top-performing articles with fresh benchmarks, new SAAIL Lab citations, and an updated `updated` frontmatter field so Google receives fresh `dateModified` and sitemap `lastmod` signals.
