# Brahmi (BD): T6, T8, T9, T13, T14, and shares of T10, T11, T12 (agreed split)

## Scope
- **T13 New project server (owner).** AWS Budget alert first; instance, security group, Elastic IP, DNS names, Docker, Caddy with HTTPS, Jenkins and agent, Prometheus, Grafana, Node Exporter, TeX Live image; configuration saved in `deploy/`; the stop and teardown procedure. Created after Assignment 8 is submitted. BD does or explicitly authorizes every AWS and DNS change; the AI assistant prepares commands and files and reads, nothing paid without a yes for that step. See `ENVIRONMENT.md`.
- **T1 (repository creation).** Create the public GitHub repository `ssw590-g1-devops-pipeline` under BD's account, add SD as collaborator, protect `main`.
- **T14 GitHub webhook to Jenkins (owner).** The receiver on the new Jenkins, the webhook with a shared secret typed by a person, a tested push that starts the job; the manual button as fallback.
- **T6 Jenkins pipeline for the demo (owner).** Stages (SD's order) Checkout, Version, Build, Test, Reverse documentation, Compile LaTeX, Package, Archive; `Jenkinsfile` in the project repository (branch `bd/t6-jenkinsfile`, commit e516298, aligned with SD's PR #1: branch's own commit, `build/version.tex`, latexmk `-output-directory=build/docs`, smoke test; dry run in the agent image Nov 30: all stages OK, 1.0.5 from d436a82, 16/16; SD reviewed it Nov 30; plain Pipeline job on main, not multibranch, so no PR merge commit is built), agent image `bd-work/deploy/agent/Dockerfile` (built locally Nov 30: 1.32 GB, Python 3.13, Graphviz 2.42, latexmk 4.86, TeX Live 2025, Docker CLI 25.0.5). **Requirements for the report:** agent packages python3, python3-venv, python3-pip, git, zip, graphviz, latexmk, texlive-latex-base, texlive-latex-recommended, texlive-latex-extra, texlive-fonts-recommended, lmodern, Docker CLI 25.0.5; Jenkins plugins github, workflow-aggregator, git, matrix-auth, junit, timestamper (`deploy/jenkins/plugins.txt`); same stage names as the GitHub Actions workflow; about five minutes or less; artifact archived with the version in its name.
- **T8 Cloud load view (owner).** Grafana panels for CPU, memory, disk and network with a short refresh, a terminal with `docker stats` or `htop` beside them, a rehearsed run in which the load visibly changes; the limits (30-second scrape) noted.
- **T9 Configuration walkthrough (owner).** One short page per configuration file with what it does for the pipeline and the settings that matter; links into the repository.
- **T10 SWOT (draft for Jenkins).** From logged facts of Assignments 4 to 8 and of the new server: setup effort, maintenance (the controller and agent changes, the Groovy escape incident), security model (credentials bound only on the trusted agent, the Docker socket), speed, cost, what failed.
- **T11 and T12 (both).** The run sheet, the rehearsals, and the report sections on CI/CD (Jenkins), monitoring, cloud, configuration and the update history.

## Rules
The AI assistant prepares drafts, reads servers (read-only) and records evidence; commits need BD's explicit authorization per assignment or project. BD does or authorizes AWS changes, DNS, server `sudo` changes and any secret. No secrets in chat, Git or the report.

## Needs from SD
The repository layout and the code (T1), the tests (T4), the version scheme (T3), the reverse-documentation step (T5), the GitHub Actions workflow (T7).

## Checklist
- [ ] D3, D4, D5, D6, D9 decided (defaults apply) · [ ] instructor questions asked (report format, Dec 7 versus Dec 14)
- [x] AWS Budget `g1-ssw590-monthly`, USD 50 a month, created Dec 6 (evidence 587; thresholds screenshot pending; the Nov 22 report had no screenshot) · [x] new server created and secured (Nov 30: `i-08cd92f1471cd9579`, t3.medium, 30 GB gp3, `g1-project-sg` sg-0698e324fdbc00154, Elastic IP 35.153.84.26, key `g1-project`) · [x] DNS for both names (Nov 30, 35.153.84.26) · [x] HTTPS for both names (Nov 30, Let's Encrypt, evidence 553)
- [x] GitHub repository and protection (public; collaborator sakd0507; protection relaxed for the demo, D11) · [x] Jenkins on the new server (Nov 30, 553-561) · [x] webhook with secret, tested (Dec 3: push 7a84e3f started Jenkins build #4 and Actions run #9, both 1.0.8, evidence 567-574)
- [x] Jenkins demo job with the stages above (builds #1-#4) · [x] artifact archived with the version in its name (`twintrack-1.0.8.zip`, 570)
- [x] Grafana panels and refresh (Dec 3, 575) · [ ] rehearsed run with a visible load change (first view: build #5, 578) · [ ] screenshot or recording
- [ ] configuration pages for each file · [ ] SWOT of Jenkins drafted with evidence · [ ] run sheet · [ ] two rehearsals
- [ ] report sections · [ ] joint PDF build · [ ] stop or teardown after grading, costs recorded

## Reminders (dated)
- [ ] **Dec 15:** open Billing, Credits and read the estimated remaining balance (Dec 6: $76.76; about $41 expected on Dec 16 (not $30: corrected Dec 7) if both servers run until then, after the resize to t3.large at about $3.5 a day; read it also on Dec 7 and 8 to see the daily drop). If it is low, tell the AI assistant before Dec 16 so we plan around real charges.
- [ ] **After Assignments 8 and 9 are graded:** tell the AI assistant; then deactivate the `ta.reviewer` account in Zammad (if the resize is done, that is all; if not, resize to t3.large).
- [ ] **Dec 15 at the latest:** the last build of the manual chapter on Gitea Actions (the report is due Dec 16, 11:59 pm).
