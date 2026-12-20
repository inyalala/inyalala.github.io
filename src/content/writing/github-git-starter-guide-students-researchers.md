---
title: "Getting Started with GitHub and Git: A Practical Guide for Data Science and AI Students"
shortTitle: "GitHub & Git Starter Guide for Students"
date: "2026-12-20"
category: "Scholar Guide"
readingTime: "12 min read"
summary: "A step-by-step guide for undergraduate, MTech, and PhD students on GitHub accounts, repositories, publication-grade README files, local Git workflows, .gitignore rules for ML data, and building a verifiable research portfolio."
tags:
  - GitHub
  - Git
  - Student Guide
  - Reproducible AI
keywords:
  - how to use GitHub for students
  - Git vs GitHub
  - GitHub tutorial for data science
  - how to write a README file
  - reproducible AI portfolio
  - GitHub Student Developer Pack
  - IIT Madras Zanzibar
image: "/images/writing/github-git-student-guide.webp"
imageAlt: "Close-up of source code open on a laptop screen on a desk (Photo: Laptop Programmcode, Wikimedia Commons, CC0)"
---

Most undergraduate and graduate students arrive at their first research project or internship application with strong coursework saved inside laptop folders named `final_model_v3_REAL.ipynb`. When a supervisor, reviewer, or hiring engineer asks for a link to verify how the code actually runs, there is nothing shareable.

GitHub closes that gap. It serves as both a backup system and a public engineering record. Recruiters, faculty advisors, and conference reviewers inspect repositories to check code structure, commit discipline, documentation clarity, and reproducibility before they ever read a bullet list on a CV. This guide walks step by step from creating a clean account to publishing research-ready data science and AI repositories, complementing our [Student Skills in the Age of AI guide](/writing/student-skills-age-of-ai-careers/) and coursework in [Z5007 Programming and Data Structures](/courses/z5007/).

## 1. Create a Professional Account and Claim Student Benefits

Go to `github.com` and create an account using a username you will feel comfortable printing at the top of a journal paper, CV, or internship dossier. Short combinations of your name work well, such as `firstnamelastname` or `initial-lastname`. Add your real name, institutional affiliation, a short one-line bio describing your focus area, and a clean headshot.

Verify your university email address in your account settings immediately, then apply for the GitHub Student Developer Pack through `education.github.com/pack`. Approval gives access to free GitHub Pro features, private collaboration repositories, cloud credits, and domain perks that reduce the cost of hosting thesis demos and project websites.

## 2. Learn the Four Core Sections of Your Dashboard

GitHub looks busy on first login, yet beginners only need four sections to work effectively:

- **Repositories:** Dedicated folders that store one project's code, documentation, configuration files, and version history.
- **Issues:** A structured task board for logging bugs, experiments to run, dataset checks, and supervisor feedback with numbered references.
- **Pull Requests:** Proposed changes reviewed side by side before merging into the main branch, which protects working code when collaborating with lab mates.
- **Profile:** Your public landing page showing pinned repositories, contribution history, and your bio README. Pin your three strongest projects rather than leaving empty homework forks visible.

## 3. Create Your First Repository and Structure It Cleanly

Select the `+` menu in the top bar and choose **New repository**. Enter a descriptive lowercase name with hyphens, such as `cassava-disease-baseline` or `swahili-intent-classifier`. Write a concise one-sentence description, choose **Public** for portfolio projects or **Private** for active unpublished research, tick **Add a README file**, and select a Python `.gitignore` template plus a license such as `MIT` when publishing open code.

Once the repository opens, organize files by responsibility rather than dumping every script at the root level:

```text
cassava-disease-baseline/
├── configs/           # Hyperparameters and split settings in YAML or JSON
├── notebooks/         # Exploratory plots and error audits only
├── src/               # Reusable data loading, training, and evaluation scripts
├── tests/             # Small checks for preprocessing and data leakage
├── .gitignore         # Rules that keep raw datasets and secrets out of Git
├── requirements.txt   # Pinned package versions for reproducible setup
└── README.md          # Project overview, run steps, and verified metrics
```

Separating `notebooks/` from `src/` lets another student or reviewer re-run training from one terminal command without stepping through out-of-order Jupyter cells.

## 4. Write a Publication-Grade README File

Your `README.md` file is the front door to your work. A visitor usually decides in under thirty seconds whether a project is serious or abandoned. Include what problem the project solves, where the data came from, exact installation steps, the command that reproduces the main table, verified results, and any known limitations.

Copy this template into your repository as a starting point:

```markdown
# Project Title

One-paragraph overview explaining the problem, target setting, and main outcome.

## Dataset Provenance
- Source and license: link or citation
- Split design: specify grouped or temporal splits to prevent leakage
- Note: raw data is excluded from Git; see download instructions below

## Environment Setup
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

## Reproduce Main Result
python src/train.py --config configs/baseline.yaml
python src/evaluate.py --checkpoint outputs/best.pt

## Verified Results
| Model | Split | Macro-F1 | Latency (CPU) |
| --- | --- | ---: | ---: |
| MobileNetV3-Small | Grouped field test | 0.84 | 21 ms |

## Limitations and License
State known failure modes briefly. Released under the MIT License.
```

Treat every number in your README as a factual claim backed by committed config files and an evaluation script.

## 5. Browser Uploads Versus the Local Git Workflow

You can upload small coursework files directly in the browser by opening your repository, selecting **Add file**, choosing **Upload files**, entering a clear commit message, and selecting **Commit changes**. Browser uploads help during week one, though real research projects move to local Git quickly because it records line-by-line history and integrates with your editor.

Five terminal commands cover roughly 90% of daily academic work:

```bash
git clone https://github.com/your-username/your-repo.git
git status
git add src/train.py README.md
git commit -m "Add grouped cross-validation split for field evaluation"
git push origin main
```

Write commit messages that explain what changed and why. Messages such as `update`, `fix`, or `final` give reviewers and your future self zero context when tracking down a regression two weeks before a deadline.

### Protect Your Repository With `.gitignore`

Never push API keys, passwords, raw image folders, or multi-gigabyte model checkpoints into Git. Large binaries bloat clone times permanently, and leaked cloud keys are scraped within minutes on public repositories. Keep a practical `.gitignore` file in every Python or machine learning project:

```plaintext
# Secrets and local environment
.env
*.pem
__pycache__/
.venv/

# Raw data and large outputs
data/raw/
*.csv
*.zip
*.pt
*.pth
*.onnx
outputs/
wandb/
```

Host datasets and trained weights on dedicated storage such as Zenodo, Hugging Face, or institutional repositories, then link the DOI or download script inside your `README.md`.

## 6. Git vs GitHub

Students often use the two names interchangeably, which causes confusion when setting up SSH keys, branches, or lab workflows. They perform distinct jobs:

| Dimension | Git | GitHub |
| --- | --- | --- |
| Core role | Local version control software that tracks snapshots of files over time | Cloud hosting platform for Git repositories and team collaboration |
| Where it runs | Installed on your laptop, lab workstation, or remote GPU server | Accessed through a web browser, API, or `git push` over the network |
| Internet required | Works completely offline for commits, diffs, and branch switches | Requires connectivity to push, pull, review Pull Requests, or file Issues |
| Portfolio features | Stores history only, with no public profile page or issue tracker | Provides public profiles, Issues, Pull Requests, GitHub Actions, and Pages |

Learning both together pays off across every technical discipline, from experimental notebooks to full conference code releases.

## 7. Turn Coursework Repositories Into a Research Portfolio

An empty repository from a single tutorial rarely stands out. Pick two or three projects where you audited data quality, tested a concrete failure mode, and documented results cleanly. Pair your code release with clear scientific writing using our [Overleaf, LaTeX, and Clean BibTeX Citations guide](/writing/overleaf-latex-citation-starter-guide/), and check hardware budgets before choosing architectures with our [Adapting AI Models for Resource-Constrained Environments guide](/writing/adapting-ai-resource-constrained-africa/).

For agricultural AI learners, start by reproducing a baseline on a public dataset using strict grouped splits, then compare concepts across [The ABCs of AI in Agriculture](/writing/abcs-of-ai-in-agriculture/). Open research code and lab benchmarks from our group live at the [SAAIL Lab GitHub organization](https://github.com/saaillab). Start small this week: push one clean repository with an honest README, a working `.gitignore`, and a reproducible run command.
