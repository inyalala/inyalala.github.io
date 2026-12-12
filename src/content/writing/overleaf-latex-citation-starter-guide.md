---
title: "Getting Started with Overleaf, LaTeX, and Clean BibTeX Citations"
shortTitle: "Overleaf, LaTeX & Clean Citations Guide"
date: "2026-11-22"
category: "Scholar Guide"
readingTime: "11 min read"
summary: "A complete thesis and Q1 manuscript starter manual covering modular Overleaf folder architecture, evidence-first section drafting, verified DOI BibTeX templates, booktabs tables, vector graphics, and zero-defect pre-submission audits."
tags:
  - Overleaf
  - LaTeX
  - Scientific Writing
  - Student Guide
image: "/images/writing/overleaf-latex-guide.webp"
imageAlt: "Scholar walnut study desk with open technical book, brass fountain pen, laptop split editor, and ceramic mug of spiced tea"
---

Moving from fragile word-processor documents to **Overleaf** and **LaTeX** eliminates last-minute formatting chaos before conference, journal, and thesis deadlines. When cross-references, mathematical equations, table numbering, and bibliography entries synchronize automatically from structured plain-text source, authors can concentrate on statistical validity, crisp figures, and clear scientific argument.

Yet first-time M.Tech, PhD, and undergraduate capstone writers still lose hours to avoidable Overleaf errors: unwieldy single-file drafts, broken relative image paths, unverified `.bib` keys with corrupted capitalization, vertical grid lines inside tables, and blurry screenshots pasted into vector PDFs. This manual lays out the exact workflow used across SAAIL Lab submissions.

## 1. Set Up a Modular Overleaf Directory Tree First

Putting `3,000` lines into one monolithic `main.tex` slows preview compiles and causes merge conflicts when multiple co-authors edit simultaneously. Organize every manuscript or thesis from Day 1 with a clean, portable directory hierarchy:

```text
manuscript-root/
  main.tex                # Document class, packages, metadata, \input{} sequence
  references.bib          # Single verified BibTeX database
  sections/
    01_introduction.tex
    02_related_work.tex
    03_methods.tex
    04_results.tex
    05_discussion.tex
    06_conclusion.tex
  figures/                # Vector PDFs (Matplotlib/TikZ) and cropped 300+ DPI photos
  tables/                 # Separate large booktabs tables when helpful
```

Inside `main.tex`, configure graphics lookup once and stitch sections cleanly with `\input{...}` (never `\include{...}` inside journal articles, because `\include` inserts forced page breaks):

```latex
\usepackage{graphicx}
\usepackage{booktabs}
\usepackage{amsmath,amssymb}
\graphicspath{{figures/}}

% Inside document body:
\input{sections/01_introduction}
\input{sections/02_related_work}
\input{sections/03_methods}
```

## 2. Draft Sections in Evidence Order (Never Abstract-to-Conclusion)

Staring at an empty `01_introduction.tex` blocks progress. Experienced researchers write in the reverse of reading order so claims always match verified measurements:

1. **Outlines & Visual Backbone First:** Sketch the exact four to six tables and charts your paper needs before writing prose sentences.
2. **Methods Immediately:** Record data provenance, deduplication thresholds, group-disjoint splits (`train/val/test`), preprocessing steps, parameter counts, optimizers, random seeds, software versions, and GPU/CPU hardware specs while experiments are still fresh.
3. **Results Next:** Report exact quantities, dispersion (`mean +- SD`, `95% CI`), and test statistics sequentially tied to `Table~\ref{...}` and `Fig.~\ref{...}` without mechanically reading every table row aloud.
4. **Discussion & Conclusion:** Explain *why* mechanisms behaved as measured, contrast directly with prior studies, state concrete scope limitations and mitigations, and summarize actionable engineering or scientific conclusions without copying sentences from Results.
5. **Introduction, Abstract & Title Last:** Frame the research gap tightly around what the data proved. Ensure the Abstract contains zero citations, zero table/figure numbers, and zero undefined acronyms.

## 3. Enforce Strict BibTeX & Citation Hygiene

Nothing triggers reviewer skepticism faster than malformed author names, missing conference locations, swapped DOIs, or uncited entries leftover from a copied template. Follow four non-negotiable `.bib` habits:

- **Export Directly From Primary Registries:** Pull `.bib` records exclusively from **Crossref**, **IEEE Xplore**, **ScienceDirect**, **ACM Digital Library**, **Springer**, or official proceedings (**CVPR**, **ICLR**, **PMLR**). Never trust hand-typed web snippets or LLM-guessed pages and DOIs without checking the live landing page.
- **Protect Capitalization With Braces:** BibTeX automatically lowercases non-initial letters inside `title`. Wrap proper nouns, regional names, datasets, and model acronyms in curly braces:

```bibtex
@article{nyalala2026compositional,
  author  = {Nyalala, Innocent and Ndowo, Patrick Vincent and Bhatt, Nirav},
  title   = {Segmentation-First Compositional Explainable {AI} Eliminates Acquisition Shortcuts in Commercial {Zanzibar} Clove Grading},
  journal = {{ETRI} Journal},
  year    = {2026},
  doi     = {10.4218/etrij.2026-0225}
}
```

- **Use Predictable Human-Readable Keys:** Format keys consistently as `firstauthorYearKeyword` (for example `nyalala2026cloves`, `he2016resnet`, `sainani2014writing`) so drafts read clearly during source review.
- **Verify Zero Uncited or Undefined Citations:** Before exporting any submission archive, inspect Overleaf's log warnings to confirm zero `Citation '...' undefined` warnings, zero missing DOIs on `2020+` peer-reviewed articles, and zero unused entries inside `references.bib`.

## 4. Tables, Cross-References & Vector Figures That Pass Review

Peer reviewers inspect figures zoomed in at `300%` on large monitors. Small typographic upgrades make tables and plots immediately publication-grade:

- **Use `booktabs` Tables With Zero Vertical Rules:** Never wrap tables in `|c|c|` cell boxes. Use `\toprule`, `\midrule`, and `\bottomrule` from the `booktabs` package, right-align or decimal-align numbers (`tabular-nums` / `siunitx`), and reserve bold strictly for the strongest verified column value.
- **Keep Captions Concise (1 to 2 Sentences):** Describe *what* the table or graphic displays cleanly in one or two sentences; place hyperparameter lists, seeds, and split definitions inside body text or brief `\dagger` table footnotes.
- **Export Charts as Vector PDFs:** Save Matplotlib, Seaborn, and R plots directly via `fig.savefig("figures/fig1_ablations.pdf", bbox_inches="tight")` rather than low-resolution PNG screenshots so axis ticks, legends, and math symbols render crisply at any zoom level. Use colorblind-safe palettes such as **Okabe-Ito** or **viridis**.
- **Consistent Cross-Referencing Conventions:** Connect labels tightly using non-breaking tildes (`Table~\ref{tab:ablation}`, `Eq.~(\ref{eq:loss})`), start sentences with spelled-out **`Figure~\ref{fig:pipeline}`**, and abbreviate **`Fig.~\ref{fig:pipeline}`** mid-sentence. Never begin a sentence with raw digits (`4,603 buds...` -> `Across all 4,603 buds...` or `The 4,603-image benchmark...`).

## 5. Pre-Submission Overleaf Compilation & Backup Checklist

Overleaf History is useful for day-to-day drafting, yet every student or research team should protect long-term reproducibility locally:

1. **Snapshot Source at Every Milestone:** Export a clean source `.zip` containing **only `.tex`, `.bib`, and `figures/`** (excluding intermediate `.aux`, `.log`, `.out`, `.bbl`, and `.blg` build clutter) at draft freeze, submission, and revision stages, and verify that the `.zip` compiles standalone in a fresh directory or Git repository.
2. **Eliminate LaTeX Warnings:** Resolve every `Overfull \hbox`, undefined label (`??`), and BibTeX warning before uploading to Editorial Manager or OpenReview.
3. **Strip LaTeX Markup for Portal Copy-Paste Fields:** Submission forms break when `$\%$` or `~` commands get pasted into web Title or Abstract boxes; generate clean plain-text blocks separately before upload.

Students preparing course reports or capstones at IIT Madras Zanzibar can also download verified BibTeX files from our [Publications catalog](/publications/), practice with structured templates in [Teaching & Courses](/courses/), or review research supervision paths on [Work With Me](/work-with-me/).
