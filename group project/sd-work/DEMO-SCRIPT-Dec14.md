# TwinTrack live demo script, Mon Dec 14, 2026

BD = Brahmi, SD = Sakshi. 20 minutes in total, Q/A included.
Everything is shown live in the browser and the terminal. The deck is opened only once, for the SWOT (step 8).

Today's numbers: the push makes version **1.0.14**, with **17 tests**.

---

## Ready before the call

**SD, terminal, already open in the folder:**
```bash
cd ~/Documents/"SSW Final Project"/twintrack-code
```
The #7 change is already in this folder; it is not committed yet.

**SD, browser tabs, in this order:**
1. Issue #7: https://github.com/brahmi9811/ssw590-g1-devops-pipeline/issues/7
2. The repository: https://github.com/brahmi9811/ssw590-g1-devops-pipeline
3. The Actions tab: https://github.com/brahmi9811/ssw590-g1-devops-pipeline/actions

**BD, browser tabs, in this order:**
1. The Jenkins job: https://pipeline.ssw590-g1.tech/job/twintrack/
2. Grafana, dashboard "TwinTrack build load", set to Last 5 minutes: https://load.ssw590-g1.tech

**BD:** the deck, open at the SWOT of GitHub Actions slide.

---

## 1. Introduction (0:00–1:00) · BD shares · the repository page
> "We're Group 1, Brahmi and Sakshi. We built one CI/CD pipeline that runs in two tools: GitHub Actions on GitHub's cloud, and Jenkins on our own AWS server. A push to main starts both. They run the same eight stages with the same scripts and give the commit the same version number. We'll show it with one real change, live."

**→ SD shares.**

## 2. Issue tracking (1:00–2:30) · SD · tab: issue #7
> "This is an existing issue in our GitHub repository: the task summary should show how many high-priority tasks are still open. I'll comment that I'm starting work on it."

Paste this comment and click **Comment**:
```
Starting this now: I'm adding open_high (HIGH tasks not done) to TaskBoard.summary() and the API, a unit test for it, and one line in the architecture document. The pipeline will build, test and package it as the next version.
```
> "The comment is posted with its time."

## 3. Version control (2:30–4:30) · SD · terminal


```bash
git commit -am "Show open high-priority tasks in the summary (closes #7)"
git rev-list --count HEAD
```
> "This is commit number 14, so the version will be 1.0.14. 'closes #7' will close the issue."

```bash
git push origin main
```
> "Pushed to main."

## 4. Pipeline trigger (4:30–5:30) · SD, then BD
**SD (tab: Actions, refresh):**
> "GitHub Actions started by itself from the push. Here is the run with our commit message."

**→ BD shares (tab: Jenkins job, refresh):**
> "And Jenkins on our AWS server started from the same push, through a GitHub webhook: 'Started by GitHub push'."

## 5. Build stages, tests and version on Jenkins (5:30–8:00) · BD
Click the new build, then **Pipeline Overview**.
> "These are the eight stages: Checkout, Version, Build, Test, Reverse documentation, Compile LaTeX, Package and Archive. They run on our build agent, build-agent-2."

Click the **Test** stage.
> "The tests: PASS, 17 run. That includes the new test."

Point at the build name and the artifact.
> "The build is named 1.0.14, and it produced twintrack-1.0.14.zip. The whole build took about 20 seconds."

**→ SD shares.**

## 6. Build stages, tests and version on GitHub Actions (8:00–10:00) · SD
Tab: Actions, open the run.
> "The same eight steps on GitHub's runner. It takes 1 to 2 minutes, because it installs Graphviz and TeX Live first."

Scroll to the run summary.
> "TwinTrack 1.0.14, the same commit, tests PASS, 17 run. Both tools give the same version."

Click the artifact **twintrack-1.0.14** to download it.

Tab: issue #7, refresh.
> "And the issue closed itself from the commit."

## 7. Reverse documentation (10:00–11:30) · SD · Finder


**→ BD shares.**

## 8. Cloud execution: the server's load (11:30–13:30) · BD
Tab: Jenkins job. Click **Build Now**. Switch to the Grafana tab.
> "This is our AWS server, monitored with Prometheus and Grafana. I just started a build. You can see the CPU, disk writes and network go up while it runs, about 20 seconds. CPU reaches about 55 to 60 percent."
> "This shows our server only. GitHub Actions runs on GitHub's machines, so its load isn't here."

## 9. SWOT (13:30–15:00) · BD shares the deck
**SWOT of GitHub Actions slide, SD speaks:**
> "GitHub Actions. Strength: no setup, it ran at the first push, and it costs $0 for a public repository. Weakness: 1 to 2 minutes per run, mostly installing tools. Opportunity: a prepared image or a cache would cut that. Threat: we depend on GitHub's service. A package mirror once hung for 18 minutes, so we added an 8-minute timeout."

**SWOT of Jenkins slide, BD speaks:**
> "Jenkins. Strength: builds of about 19 seconds, and we can see their load. Weakness: setup took 4 hours, and we fixed nine problems ourselves. Opportunity: building pull requests too. Threat: it's on the internet. Grafana ran on its default password for about 2 days before we caught it, but only our two addresses can get past the login."

Close the deck. **→ BD shares the browser.**

## 10. Configuration files (15:00–17:00) · BD, then SD · tab: the repository
**BD:** open `Jenkinsfile`.
> "The Jenkins pipeline: the eight stages, the agent label 'build', started by the GitHub webhook."

**BD:** open `deploy/docker-compose.yml`.
> "Our server runs six containers: Jenkins, its agent, Caddy for HTTPS, Prometheus, Node Exporter and Grafana."

**→ SD shares.** Open `.github/workflows/pipeline.yml`.
> "The GitHub Actions workflow: the same eight steps, with a read-only token."

**SD:** open the `scripts` folder.
> "Both tools call these same scripts. `version.sh` makes the version from the commit count, `run_tests.py` runs the tests, and the package script builds the ZIP."

> "To sum up: one pipeline, two tools, and the same version on every commit. Thank you. We're happy to take questions."

## 11. Q/A (17:00–20:00) · both
| Question | Answer |
|---|---|
| **How is the version made?** | "major.minor from the VERSION file, plus the number of commits on main. We merge with Rebase and merge, so both tools count the same commits." |
| **What happens when a test fails?** | "The Test stage fails and the later stages, including Package, don't run. Our branch `sd/t4-failing-test` shows that." |
| **Is the webhook safe?** | "GitHub signs each delivery with a shared secret, and Jenkins rejects anything not signed with it." |
| **What does it cost?** | "Our server is about $1.20 a day, covered by AWS credits. GitHub Actions is free for a public repository." |

---

## If time permits: architecture diagrams (deck, slide 12) · SD · about 1 minute
**Pointing at the slide:**
> "These two diagrams were not drawn by hand. In every pipeline run, a tool called pyreverse reads our Python source code and Graphviz draws the diagrams, so they always match the code of that version."

**Pointing at the class diagram (left):**
> "This is the class diagram. **Task** is the core: it has a title, a priority, a status, an assignee and a history, and its `move_to` method enforces the workflow rules. **Priority** and **Status** are the enums it uses. **Member** is a person a task is assigned to. **TaskBoard** manages the tasks: it adds, assigns and moves them, and its `summary` method is the one we changed today for issue #7. **JsonStore** saves and loads the board, and **TransitionError** is raised when a move breaks a rule."

**Pointing at the package diagram (right):**
> "This is the package diagram: how the modules depend on each other. Everything depends on **models**, the domain objects. **board** builds on models. **api**, the HTTP interface, and **store**, saving to a file, both build on board. So the dependencies point one way, with no cycles."

**To close:**
> "This slide is from an earlier build. The diagrams in today's ZIP were drawn from today's commit, and they're also inside the architecture PDF."
