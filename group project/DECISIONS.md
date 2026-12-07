# Decisions (D1 to D11) and the decision log

"Decided" means BD and SD decided it (the split and roles were checked together; the tool pair and the other items on Nov 17 and 18); "later" means we leave it open on purpose and the default applies if nothing else is said. Nothing is built on an open decision that blocks it.

| # | Decision | Options | Status and recommendation | Who |
|---|---|---|---|---|
| D1 | **How the demo push starts the pipelines** | one push starts both tools; separate triggers | **Decided in principle:** one push on GitHub starts GitHub Actions (hosted) and, through a GitHub webhook, Jenkins on our new server; a manual "Build Now" is the fallback. Jenkins is the main show (stage view, runs where the load is visible). | both |
| D2 | **Repository and code** | the assignments repository; a Gitea repository; a small new GitHub repository | **Decided: a small new GitHub repository** (proposal name `ssw590-g1-devops-pipeline`, public recommended, under BD's account with SD as collaborator), separate from the assignments. The code is a small Python service with a few classes (so pyreverse draws something useful) and tests. | both |
| D3 | **What the LaTeX stage compiles** | the whole report (several minutes); a small `docs/` architecture document (about one minute) | **Later;** default: the small `docs/` document in the live run; the report is built by the pipeline as a separate artifact. | SD |
| D4 | **The changelist** in `major.minor.changelist` | Git commit count; CI build number; counter file | **Later;** default: Git commit count (`git rev-list --count HEAD`), identical for both tools for the same commit. `major.minor` from `VERSION`. | both |
| D5 | **Artifact** | ZIP; image tag; both | **Later;** default: a ZIP `twintrack-<version>.zip` with code, the compiled PDF and the diagrams, plus an image tagged with the same version. | SD |
| D6 | **Reverse documentation tool (bonus)** | pyreverse with Graphviz; Doxygen with Graphviz | **Later;** default: pyreverse (Pylint) with Graphviz; go for both bonuses (demo +5, report +5) if time allows. | SD |
| D7 | **The two tools for the SWOT** | Jenkins and GitHub Actions; Jenkins and Gitea Actions | **Decided: Jenkins and GitHub Actions**, as in the submitted proposal. An earlier draft recommended Gitea Actions; that was a drift and is withdrawn. Gitea Actions is cited only as a close relative. | both |
| D8 | **Where the pipeline runs and where the load is shown** | the assignments server; a new server | **Decided: a new, separate AWS server** for the project (`ENVIRONMENT.md`). Assignments 6 to 9 keep their own infrastructure. | BD |
| D9 | **Cloud load demonstration** | Grafana panels with a short refresh; `htop` or `docker stats` beside it; both | **Decided Dec 3: Prometheus every 5 s** (a build's stage work is about 17 s, so 30 s caught one point at most); provisioned dashboard "TwinTrack build load", refresh 5 s, shown on **Last 5 minutes** in the demo; `docker stats` optional beside it. Build #5 visible as about 50 % user CPU for about 20 s (evidence 578). | BD |
| D10 | **The final report** | a chapter in the assignments manual; a separate document that follows the manual | **Decided (Nov 30, professor's answer, reported by BD): a new chapter in our existing IT manual** (`group1-manual` on Gitea), titled *Configuring and Running the DevOps Pipeline*, built by the manual's Gitea Actions workflow like Assignments 5 to 9, with a new Document History row. No separate report document and no `report/` folder in the project repository. | both |
| D11 | **Branch protection on `main` of the project repository** | keep the PR + 1 review + `pipeline` check; remove it | **Decided (Nov 30, BD): relax it after PR #2 is merged** (no pull request and no status check required; force-pushes and deleting `main` stay blocked), so the live demo is one direct push to `main` that starts GitHub Actions and, by webhook, Jenkins (D1; Canvas step 2 "push the change to source control"). Development until then used reviewed pull requests (#1, #2); the report states both. Pushes stay normal (no force-push); each of us still asks the other to look at a change before pushing outside the demo. | BD |

## Open questions for the instructor
1. ~~Separate document or a chapter in our manual?~~ **Answered Nov 30: a new chapter in the existing manual** (D10).
2. The demo is on Dec 14 while Canvas shows Dec 7 as the due date: what must be submitted by Dec 7, if anything?
3. The report rubric lists nine rows of 10 points (90) but the text says 100 points plus 10 bonus. Which is right?
4. Are Gitea (our assignments) and a new GitHub repository for the demo both fine, with GitHub as the demo's source control?

## Decision log
| Date | Decision | Taken by | Note |
|---|---|---|---|
| 2026-11-17 | D7: the two tools for the SWOT are **Jenkins and GitHub Actions** (as in the proposal) | BD and SD | Gitea Actions stays what builds the assignments manual and is cited only as a relative. |
| 2026-11-17 | Roles revised from the proposal's section 5.11 to the split in `TASKS.md` | BD and SD | The proposal was a baseline; the split follows what each of us built since October; it was checked together and needs no further confirmation. |
| 2026-11-18 | D2: a small new GitHub repository for the demo | BD and SD | The issue, commit and push happen on GitHub. |
| 2026-11-18 | D1: Jenkins starts from a GitHub webhook (a small change on the new Jenkins is accepted) | BD | A manual button is the fallback. |
| 2026-11-18 | D8: a new, separate AWS server for the project | BD | Not the assignments server. Created after Assignment 8 is submitted; budget alert first. |
| 2026-11-18 | D10: preference for a separate report document following the manual; **decision pending the professor's answer** (BD will tell us) | BD | Open question 1 for the instructor. |
| 2026-11-18 | Demo planning date: Dec 7 (internal deadline); the live demo is Dec 14 | BD | Report due Dec 17. |
| 2026-11-18 | D3, D4, D5, D6, D9 decided later | BD | Defaults apply. |
| 2026-11-30 | D10: the report is **a new chapter in our existing manual** (professor's answer) | professor, reported by BD | Built by the manual's Gitea Actions workflow; the assignments server (Gitea) must keep running until Dec 16 (the report's due date; corrected from Dec 17 on Dec 6). |
| 2026-11-30 | D11: branch protection on the project `main` **relaxed after PR #2** (direct pushes allowed, force-push and deletion still blocked), for a one-push demo; merge method: **Rebase and merge only** | BD | PR #1 and #2 were reviewed; the change is recorded in the report. |
| 2026-11-30 | No fixed day targets: we work **continuously, whenever both are available**, in the order in `README.md`; only Canvas dates (demo Dec 14, report Dec 16) are fixed | BD | Replaces a day-by-day plan drafted the same evening. |
| 2026-12-03 | D9: 5-second scrape and a provisioned load dashboard | BD | Evidence 575, 578. |
| 2026-12-03 | Jenkins agent renamed `build-agent-2` to rotate its secret, which had appeared in a process listing during a check | BD | Old node deleted (579); label `build` unchanged. |
| 2026-12-03 | From now on **BD commits and pushes all project files**; the AI assistant only prepares changes | BD | |
| 2026-12-06 | Canvas dates re-read from BD's screenshot: **report due Wed Dec 16, 11:59 pm** (not Dec 17); demo due Dec 14 (the individual exam project is not part of our group manual) | BD | Replaces every "Dec 17" in the plan. |
| 2026-12-06 | The assignments server stays t3.xlarge until Assignments 8 and 9 are graded (BD tells us); then resize to t3.large, which fits (peak memory 4.9 GiB in 7 days, 8 GiB available) | BD | No instructor email; saves about $2 a day, about $20 until Dec 16. Cost data: evidence 588-591. |
| 2026-12-06 | **Resized** the assignments server to t3.large the same evening (BD changed her mind: the credits last only to about Dec 21 as it was, and A8 and A9 have no grading date) | BD | Evidence 600; snapshot snap-0a1a2e6c9628bd4c5 kept as the way back; `ta.reviewer` untouched until the grades are in. |
| 2026-12-07 | No email to the TA or the professor about faster grading; BD tells the AI assistant when Assignments 8 and 9 are graded. **The report is built and submitted by Dec 15 evening regardless of the grades** (due Dec 16, 11:59 pm); the **teardown of the assignments server waits for both** (final PDF submitted and A8, A9 graded): back up (manual repo with all branches, final PDF, Gitea dump), stop, then terminate, release the Elastic IP, delete the volume, the snapshot and the DNS records. The project server can be stopped after the demo on Dec 14 | BD | Credits (expiring Feb 16, 2027) are kept for BD's personal projects; about $41 expected on Dec 16. |
