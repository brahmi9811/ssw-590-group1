# T11b: demo deck, slide by slide (draft 1, Dec 7, 2026). SD builds the PowerPoint from this; BD reviews.

**What it is for.** Canvas, "Final Project Demo -- Group" (due Mon Dec 14, 11:59 pm): the deck is **uploaded to Canvas** and the **same deck is presented live online in class**, next to the live demo of the real tools (issue, commit, both pipelines, Grafana). So the deck has two jobs: it must stand on its own for the grader who reads it later, and it must be a quick anchor during the live run.
**Size:** 14 slides, 20 minutes including Q/A (timings are in the speaker notes and in `T11-demo-run-sheet.md`). **Style:** 16:9; dark title and closing slides, white content slides; one message per slide; body text 14 pt or larger; every content slide has a screenshot, diagram, table or number callout, not only bullets. Colors: charcoal `17252E`, deep blue-teal `0B4F6C`, teal `0E7C7B`, amber `E8A33D`, light grey `EEF3F5`. Fonts: Cambria for titles, Calibri for text. No secrets, tokens or e-mail addresses in any screenshot.
**Screenshots** are in `group project/evidence/` (file names below); use the files as they are.

## Before you upload (checklist)
- [ ] Slide 3 has the demo issue #7 (SD, Dec 7); add a screenshot of the issue and the posted comment after the first rehearsal.
- [ ] Update the version numbers on slides 4 to 6 and 11 if new commits were merged (check `git rev-list --count HEAD`).
- [ ] Every rubric row 1 to 10 and the bonus is visible in the deck (the table at the end of this file).
- [ ] Speaker notes filled in (the text below); the file opens in PowerPoint and in Google Slides.
- [ ] Name: `TwinTrack-final-demo-Group1.pptx`.

---

## Slide 1. Title (dark)
- **Title:** One pipeline, two tools
- **Subtitle:** TwinTrack: GitHub Actions and Jenkins build the same commit
- **Visual:** a row of eight rounded boxes, the stages in order: Checkout, Version, Build, Test (amber), Reverse documentation, Compile LaTeX, Package, Archive. Small caption above: "The same eight stages run in both tools".
- **Footer line:** Brahmi Dalvi and Sakshi Deshpande | SSW 590, Group 1 | Final project demo, December 14, 2026
- **Notes (0:00 to 1:00, BD):** One sentence: we built one small pipeline for a Python service (TwinTrack) and ran it with two CI/CD tools, GitHub Actions (hosted) and Jenkins (on our AWS server), on the same commit, so the comparison is of the tools. Then go to the live issue.

## Slide 2. What we built
- **Title:** What we built
- **Left, three number callouts:** **2 tools**: GitHub Actions and Jenkins on one repository. **8 stages**: same names and same scripts in both tools. **1.0.12**: the same version in both tools for commit 101cd06.
- **Right, a diagram:** box "Push to main (GitHub)" with two arrows: to "GitHub Actions, hosted runner" and to "Jenkins on our AWS server, started by a webhook"; both arrows continue to a box "twintrack 1.0.n.zip + Docker image"; a dashed arrow from Jenkins down to "Prometheus + Grafana show the server's load".
- **Notes (1:00 to 2:00, BD):** The pipeline logic lives in four repository scripts (version, tests, reverse documentation, package). Each tool only calls them in the same order, so one commit gives the same version, the same 16 tests and the same ZIP file list in both tools. Jenkins runs on our AWS server, which also runs Prometheus and Grafana; that is how we show the load.

## Slide 3. Steps 1 and 2: the issue and the commit (rubric rows 1 and 2)
- **Title:** Steps 1 and 2: the issue and the commit
- **Left card, "Issue tracking":** the existing GitHub issue: "The task summary should show how many high-priority tasks are still open". The comment posted live: "Starting this now: adding open_high to the summary and the API, a unit test, and one line in the architecture document. The pipeline will build, test and package it as the next version."
- **Right card, "Source change":** three edits (board.py: one line in summary(); test_board.py: one unit test; architecture.tex: one sentence). Commit message in a dark code box: `Show open high-priority tasks in the summary (closes #7)`. Last line: "Then: git push to main".
- **Visual to add later:** a screenshot of the posted comment (after the rehearsal), small, in the issue card.
- **Notes (1:00 to 5:00, SD, live):** Open the existing issue, paste the prepared comment (`sd-work/T2-demo-issue-and-commit.md`), make the three edits, commit with the message above and push to main. If the push is refused because the clone is stale: `git pull --rebase`, push again; never force-push.

## Slide 4. Step 3: one push starts both tools (row 3)
- **Title:** Step 3: one push starts both tools
- **Two screenshots side by side:** `584-jenkins-build8-pr5-1.0.12-bd-2026-12-07.png` (caption: Jenkins: "Started by GitHub push", 5 to 10 seconds after the push, 18 s) and `585-actions-run16-main-1.0.12-bd-2026-12-07.png` (caption: GitHub Actions: the same commit, version 1.0.12, 1 min 52 s).
- **Bottom strip:** Automatic: GitHub sends a signed webhook (push events only). Manual path: Build Now in Jenkins, Run workflow in Actions.
- **Notes (5:00 to 6:00, BD and SD):** Show both tools starting from the same push. If Jenkins did not start, press Build Now (same pipeline) and show the webhook's last green delivery (evidence 574); if Actions did not start, Run workflow.

## Slide 5. Steps 4 and 5: the stages and the tests (rows 4 and 5)
- **Title:** Steps 4 and 5: the stages and the tests
- **Left, large screenshot:** `563-jenkins-build1-stages-graph-bd-2026-11-30.png` (the Jenkins stage graph).
- **Right:** big number "16 of 16" with the label "tests passed in every run, in both tools"; bullets: Jenkins: one box per stage, live. Actions: the step list and a test table on the run page. Compile LaTeX, Build and Package are visible stages. A failing test stops the run: no Package step.
- **Notes (6:00 to 9:30, BD for Jenkins, SD for Actions):** Walk the stages: Checkout, Version, Build, Test, Reverse documentation, Compile LaTeX, Package, Archive. Point at the test line (PASS, 18 run after the demo change (17 after the rehearsal of issue #6)) and the version in the build name. If Actions is slow (GitHub can start a run late: 3 minutes after a push in run 9, 9 min 24 s after a pull request opened in run 10; or a hung package mirror), finish on Jenkins, show Actions run 16 as the same result, and return to the live run in Q/A. Failing case for Q/A: branch `sd/t4-failing-test` (Actions run 7): Test = FAIL, later stages skipped.

## Slide 6. Step 6: a versioned artifact (row 6)
- **Title:** Step 6: a versioned artifact
- **Left, a table** (Version, Commit, Jenkins build, Actions run): 1.0.7, 9beac87, #1 to #3, #8 | 1.0.8, 7a84e3f, #4 and #5, #9 | 1.0.9, 2e40906, #6, #11 | 1.0.10, 1e7ac6d, #7, #13 | 1.0.12, 101cd06, #8 to #10, #16. Under it: "Every commit on main gets a new number, and both tools agree on it."
- **Right, two cards:** (1) `major.minor.changelist`: major.minor is the file VERSION (1.0); the changelist is the number of commits in the history. (2) `twintrack-1.0.12.zip`: source, PDF, diagrams, test report; SHA256SUMS; the image twintrack:1.0.12, whose health check must report 1.0.12.
- **Notes (9:30 on, SD):** Show the version in the run summary and in the Jenkins build name, then the ZIP and the image tag. The demo push becomes version 1.0.(commit count + 1): check `git rev-list --count HEAD` before the demo. Rebase and merge keeps main linear, so the count is the same in both tools; a merge commit would add one, a squash would lower it.

## Slide 7. Cloud execution: the load of a build (bonus, rubric row 10 of the demo)
- **Title:** Cloud execution: the load of a build
- **Left, large screenshot:** `602-grafana-dashboard-builds-9-10-network-moves-bd-2026-12-07.png`. Caption: "Our AWS server, last 5 minutes: builds #9 and #10, 12:35 AM, December 7".
- **Right, four number callouts:** 55 to 60 % (user CPU while two builds ran); 5 MB/s (disk writes at the peak); 19 kB/s (network out, 12 kB/s in); 5 s (Prometheus scrape interval).
- **Notes (9:30 to 11:30, BD, live):** Open Grafana (dashboard "TwinTrack build load"), set Last 5 minutes and refresh 5 s, press Build Now at about 9:30 (the build of the 5:00 push is about 4 minutes old by then; this is the normal step, not only a fallback) and point at the CPU, disk and network peaks. The scrape interval was cut from 30 s to 5 s because a build takes only 17 to 26 s. If the peak is small, press Build Now again. Optional: `docker stats` beside it. Fallback: evidence 578 and 602.

## Slide 8. Step 8: the configuration files (row 8)
- **Title:** Step 8: the configuration files
- **A two-column table** (file in a code font, what it does):
  - `.github/workflows/pipeline.yml`: GitHub Actions: one job, eight steps, read-only token
  - `Jenkinsfile`: Jenkins: the same stages, agent label build, webhook trigger
  - `Dockerfile`: the service image, with a health check
  - `scripts/*.sh, run_tests.py`: the real work: version, tests, diagrams, package
  - `deploy/docker-compose.yml`: the six services on the server
  - `deploy/Caddyfile`: HTTPS; team-only access; the public webhook path
  - `deploy/prometheus/prometheus.yml`: scrapes the server every 5 s
  - `deploy/grafana/provisioning/`: the data source and the dashboard, from files
- **Notes (13:00 to 15:30, BD and SD, live):** Open each file in the repository and say one sentence. If time is short, show only the first three and say where the rest are listed (`deploy/README.md` and section 11 of the manual chapter). The two pipeline files define the stages, the scripts do the work, the deploy files build the server that Jenkins and the load view run on.

## Slide 9. Step 7: SWOT of GitHub Actions (row 7)
- **Title:** Step 7: SWOT of GitHub Actions
- **A 2 x 2 grid** (Strengths, Weaknesses, Opportunities, Threats), two or three short bullets each:
  - **Strengths:** No setup: it ran at the first push. Billed $0 (public repository). GitHub patches the runners.
  - **Weaknesses:** 1 min 6 s to 1 min 56 s per run. About 82 s of a run installs tools. Its load is not visible in our Grafana.
  - **Opportunities:** A prepared image or a cache could cut the installs. An 8-minute step timeout (added).
  - **Threats:** A package mirror hung: 18 min 35 s, then cancelled. GitHub started a run 4 s up to 9 min 24 s late.
- **Notes (15:30 to 16:15, SD):** One strength, one weakness, one threat, each with its number (evidence 506, 507, 509, 510, 511). Full chart: the manual, "Modified SWOT: GitHub Actions".

## Slide 10. Step 7: SWOT of Jenkins (row 7)
- **Title:** Step 7: SWOT of Jenkins
- **A 2 x 2 grid:**
  - **Strengths:** Builds take a median of 19 s (17 to 50 s, builds #4 to #10): the tools are in the agent image. Starts 5 to 10 s after the push. The build's load is visible in Grafana.
  - **Weaknesses:** Setup took 4 h 01 min. Nine problems met and fixed by us. 142 lines of Jenkinsfile plus 415 of server files.
  - **Opportunities:** Build pull requests too (multibranch). Throw-away agents, alerts in Grafana (not tried).
  - **Threats:** Exposed to the internet from the first minute. Grafana ran on its default password for 3 days (found, fixed). Updates and the Docker socket are our risk.
- **Notes (16:15 to 17:00, BD):** Strength: 17 to 26 s and the load view. Weakness: 4 h 01 min setup and the nine problems (evidence 559, manual section 12). Threat: Grafana's default password for three days because the mounted secret file was unreadable to it; the address rule in Caddy contained it and Grafana's log showed no login from any other address (evidence 576). Full chart: the manual, "Modified SWOT: Jenkins".

## Slide 11. The two tools, measured on the same commits
- **Title:** The two tools, measured on the same commits
- **A three-column table** (Measure, GitHub Actions, Jenkins): Setup: none / 4 h 01 min. Run starts after a push: a few seconds to 2 min 51 s (once 9 min 24 s after a pull request opened) / 5 to 10 s. Run time: 1 min 6 s to 1 min 56 s / median 19 s (17 to 50 s). Cost: billed $0 (public repository) / about $1.20 a day, paid by credits. Upkeep: GitHub's job / ours: nine problems fixed. Result: 1.0.7 to 1.0.12, 16 tests / the same versions, the same tests.
- **Note under the table:** Jenkins is faster per build because its agent image already holds the tools; that is a design choice, not a property of the tool.
- **Notes (17:00 to 17:30, both):** The comparison table of the manual chapter. Message: Actions needs no setup or upkeep and costs nothing at our size; Jenkins needs a server but is faster and shows the load; one set of scripts made the second tool cheap to add.

## Slide 12. Bonus: architecture diagrams from the source
- **Title:** Bonus: architecture diagrams from the source
- **Left, large:** `504-pyreverse-class-diagram-f3f9a7c-sd-2026-11-30.png`; **right, smaller:** `505-pyreverse-package-diagram-f3f9a7c-sd-2026-11-30.png`. Text: "pyreverse (Pylint) and Graphviz draw them from src/ in every run; nobody edits them. They are inside the ZIP and the PDF." Caption: Class and package diagrams of commit f3f9a7c (version 1.0.5).
- **Notes (11:30 to 13:00, SD, live):** Open the ZIP of the new build and show `diagrams/classes_twintrack.png` and the PDF; the diagrams are regenerated from the source on every run. Fallback: the diagrams of an earlier build (evidence 504, 505).

## Slide 13. What went wrong, and how we fixed it
- **Title:** What went wrong, and how we fixed it
- **Four numbered rows** (problem on the left, fix on the right):
  1. A package mirror hung for 18 min 35 s: an 8-minute timeout on the install steps, output kept in the log.
  2. The Network panel read the container's interface, not the server's: Node Exporter on the host network; the panel now moves with a build.
  3. Grafana ran on its default password for 3 days: unreadable secret file fixed; password reset; no outside login in the log.
  4. The agent's secret showed in a process listing: new node and secret; the old node deleted.
- **Notes (Q/A material, both):** Each problem was found by checking, fixed and recorded in the chapter (section 12). The first was found in Actions run 10 (evidence 510, 511); the others on our own server (evidence 576, 586, 579).

## Slide 14. Questions (dark)
- **Title:** Questions
- **Subtitle:** One pipeline, two tools, the same version on every commit
- **Lines:** github.com/brahmi9811/ssw590-g1-devops-pipeline  |  Manual chapter: Configuring and Running the DevOps Pipeline
- **Notes (17:30 to 20:00, both):** Q/A. Topics: why two tools on one pipeline; how the version is computed and why Rebase and merge keeps it equal; why Jenkins builds only main; the webhook's shared secret; cost (about $1.20 a day, covered by credits); the failing-test branch; what we did not do (Terraform, blue/green, registry, security scans).

---

## Which slide covers which rubric row (demo, 10 rows + bonus)
| Row | Slide |
|---|---|
| 1 Issue tracking | 3 |
| 2 Version control update | 3 |
| 3 Pipeline trigger | 4 |
| 4 Build visibility | 5 |
| 5 Test execution | 5 |
| 6 Versioned artifact | 6 |
| 7 SWOT of two tools | 9, 10, 11 |
| 8 Configuration files | 8 |
| 9 Demo quality | the whole deck, the run sheet, two rehearsals |
| 10 Cloud execution (system load) | 7 |
| Bonus: reverse documentation | 12 |
