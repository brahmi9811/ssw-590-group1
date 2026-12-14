# TwinTrack final demo — presentation script (Mon, Dec 14, 2026)

20 minutes in total: about 17 minutes of demo and 3 minutes of Q/A. **BD** = Brahmi, **SD** = Sakshi.
The deck is the frame; the real tools are the demo. **[DECK]** means a slide is on screen, **[LIVE]** means the browser or terminal is.

**Today's numbers:** main is at count 13 (1.0.13, 16 tests) and the #6 rehearsal was not pushed.
So the demo push of #7 is **1.0.14 with 17 tests**. If #6 is pushed before the demo, it is 1.0.15 with 18 tests.
Check `git rev-list --count HEAD` right before you start, and say the number that the screen shows.

---

## Before you start (20 minutes before)

**SD, terminal:**
```bash
cd ~/Downloads/g1-devops-pipeline
git checkout main && git pull --rebase
git status -s
git rev-list --count HEAD
```
The count must be 13. `git status -s` must list exactly the four changed files of #7: `board.py`, `test_board.py`, `test_api.py` and `architecture.tex`.

**SD, browser tabs, in this order:**
1. Issue #7: https://github.com/brahmi9811/ssw590-g1-devops-pipeline/issues/7 (signed in as sakd0507)
2. The repository: https://github.com/brahmi9811/ssw590-g1-devops-pipeline
3. The Actions tab: https://github.com/brahmi9811/ssw590-g1-devops-pipeline/actions
4. Finder, open on Downloads (the ZIP lands there)

**BD, browser tabs, in this order:**
1. The Jenkins job: https://pipeline.ssw590-g1.tech/job/twintrack/ (signed in)
2. Grafana, dashboard "TwinTrack build load", set to Last 5 minutes and refresh 5 s: https://load.ssw590-g1.tech
3. The GitHub webhook page (Settings → Webhooks), for the fallback

**Both:**
- The deck is open in presenter view.
- Notifications are off and the browser zoom is about 125 %.
- The comment text below is ready to paste.
- One of you runs a stopwatch.

---

## The script

### 0:00–1:00 · Intro · BD · [DECK] slides 1 and 2
**Slide 1, BD:**
> "We're Group 1, Brahmi and Sakshi. Our project is one CI/CD pipeline run by two tools: GitHub Actions in GitHub's cloud, and Jenkins on our own AWS server. Both build the same commit with the same scripts, and both give it the same version number."

**Slide 2, BD:**
> "A push to main starts both tools. Each runs eight stages, from Checkout to Archive, and produces a ZIP and a Docker image named with the version: major.minor plus the number of commits. Grafana on our server shows the load of each build. Instead of describing it, we'll do one real change now, live."

**→ Switch to the browser (SD shares her screen).**

### 1:00–3:00 · Step 1: issue tracking · SD · [LIVE] tab 1, issue #7
- **SD (on screen: the open issue #7):**
  > "This is an existing issue, opened a week ago: the task summary should show how many high-priority tasks are still open. I'll comment that I'm starting it, the way a developer would."
- **Paste the comment and click Comment:**
  > Starting this now: I'm adding `open_high` (HIGH tasks not done) to `TaskBoard.summary()` and the API, a unit test for it, and one line in the architecture document. The pipeline will build, test and package it as the next version.
- **SD (points at the timestamp):**
  > "The comment is posted with its time. Now the change."

### 3:00–5:00 · Step 2: version control · SD · [LIVE] terminal
The change is **already applied** in SD's clone (uncommitted, 17 tests pass; applied Dec 14 from `demo-issue7.patch`). Don't run `git apply` again. Show the diff, then commit and push.
```bash
git diff --stat
git diff src/twintrack/board.py
```
> "Four files: two lines in the board's summary that count high-priority tasks that aren't done, a new unit test plus two updated expectations, and one sentence in the architecture document."

```bash
git commit -am "Show open high-priority tasks in the summary (closes #7)"
git rev-list --count HEAD
git push origin main
```
> "The count is now 14, so this commit will be version 1.0.14. The words 'closes #7' close the issue when the commit reaches main. I'm pushing to main, and nothing else."

If the push is refused, run `git pull --rebase` and push again. Never force-push.

### 5:00–6:00 · Step 3: pipeline trigger · SD, then BD · [LIVE]
- **SD (Actions tab, refresh; a new run appears with the commit message):**
  > "GitHub Actions started by itself from the push."
- **→ BD shares (the Jenkins job; a build appears 5 to 10 s after the push, "Started by GitHub push"):**
  > "And Jenkins on our server started from the same push, through a signed GitHub webhook. The manual path also exists: Build Now here, Run workflow in Actions."

If Jenkins didn't start, press **Build Now** and show the webhook's last green delivery. If Actions didn't start, use **Run workflow**.

### 6:00–9:30 · Steps 4, 5 and 6: stages, tests, version · BD then SD · [LIVE]
- **BD (Jenkins, open the build, then Pipeline Overview or Stages):**
  > "Eight stages, the same names in both tools: Checkout, Version, Build, Test, Reverse documentation, Compile LaTeX, Package, Archive. Each runs on our agent, build-agent-2. The whole build takes about 20 seconds, because the agent image already has the tools."
- **BD (Tests, or the Test stage log):**
  > "PASS, 17 run, so the new test is in."
- **BD (the build name and Artifacts):**
  > "The build is named 1.0.14, and the artifact is twintrack-1.0.14.zip."
- **→ SD shares (Actions run page):**
  > "The same eight steps on GitHub's runner. It's slower, about 1 to 2 minutes, because it installs Graphviz and TeX Live first. Here's the summary: TwinTrack 1.0.14, the same commit, tests PASS, 17 run. Same version in both tools."
- **SD, if Actions is still running:**
  > "Actions is still installing packages. We'll come back to it at the end."
  
  Go on, and show the finished run before Q/A.
- **SD (when the run is done):** download the artifact `twintrack-1.0.14` (it's needed at 11:30).
- **SD (issue #7 tab, refresh: Closed, with the commit linked):**
  > "And the issue closed itself from the commit."

### 9:30–11:30 · Cloud execution: the load view · BD · [LIVE] Grafana
- **BD (press Build Now in Jenkins, then switch to Grafana, Last 5 minutes):**
  > "This is our AWS server, in Grafana with Prometheus and Node Exporter. I just pressed Build Now. Watch the CPU, the disk writes and the network: this bump is the build, and it lasts about 20 seconds. CPU goes to about 55 to 60 percent, and the disk writes peak around 5 MB per second."
- **BD:**
  > "This panel shows only our server. GitHub Actions runs on GitHub's machines, so its load isn't here."

If the bump is small, press Build Now once more.

### 11:30–13:00 · Bonus: reverse documentation · SD · [LIVE] Finder
SD opens the ZIP that was downloaded in Downloads, then `diagrams/classes_twintrack.png`, then the architecture PDF.
- **SD:**
  > "Nobody drew these. pyreverse reads the source in every run and Graphviz draws the class and package diagrams. They're inside the ZIP and inside this PDF, whose title page says version 1.0.14. The new sentence about open_high is on the Workflow rules page."

If the new ZIP isn't ready, use slide 12 [DECK] and say "from an earlier build".

**→ Back to the deck.**

### 13:00–14:30 · Step 7: SWOT · SD, then BD · [DECK] slides 8 and 9
**Slide 8, SD:**
> "GitHub Actions. Strength: no setup, it ran at the first push, and it billed us $0 because the repository is public. Weakness: 1 to 2 minutes per run, most of it installing tools. Threat: we don't control the service. A package mirror once hung for 18 minutes, so we added an 8-minute timeout. And GitHub once took 9 minutes 24 seconds to start a run."

**Slide 9, BD:**
> "Jenkins. Strength: builds of about 19 seconds, and we can see their load. Weakness: setup took 4 hours, and we met and fixed nine problems. Threat: it's on the internet. Grafana ran on its default password for about 2 days before we found it. Caddy only lets our two addresses in, and the log shows no outside login."

### 14:30–17:00 · Step 8: configuration files · BD and SD · [DECK] slide 10, then [LIVE] the repository tab
- **BD (slide 10):**
  > "These are the files that define everything."
- **→ SD (opens `.github/workflows/pipeline.yml` in the repo):**
  > "The Actions workflow: one job, read-only token, actions pinned by commit, each step calls a script."
- **BD (opens `Jenkinsfile`):**
  > "The same eight stages, agent label build, started by the webhook."
- **SD (opens `scripts/`):**
  > "The real work is here, shared by both tools: `version.sh` counts the commits, `run_tests.py` writes the test report, and the package script builds the ZIP."
- **BD (opens `deploy/`, then `docker-compose.yml` and `Caddyfile`):**
  > "The server: six containers. Caddy gives HTTPS and restricts access, and the webhook path is the only public one. `prometheus.yml` scrapes every 5 seconds, and Grafana's dashboard is a file, too."

If time is short, show only the first three files and say the rest are listed in `deploy/README.md`.

### 17:00 · Comparison and close · both · [DECK] slide 11, then slide 14
**Slide 11, BD:**
> "Side by side on the same commits: Actions needs no setup and costs nothing for us; Jenkins needs a server, about $1.20 a day, but builds in about 19 seconds and shows its load. That speed is a design choice, the tools in the agent image, not a property of Jenkins."

**Slide 14, SD:**
> "So: one pipeline, two tools, the same version on every commit. Thank you. Any questions?"

### 17:00–20:00 · Q/A · both
Slide 13 ("What went wrong") and these one-liners are the backup:

| Question | Answer |
|---|---|
| **How is the version computed?** | "major.minor from the VERSION file, plus the number of commits. We merge with Rebase and merge, which keeps the count the same in both tools. A merge commit would add one, and a squash would lower it." |
| **Why only main on Jenkins?** | "So it never builds GitHub's temporary pull-request merge commit, and no fork can run code on our agent. The agent has the Docker socket." |
| **What if a test fails?** | "The Test stage fails and Package never runs." Then show branch `sd/t4-failing-test` (Actions run #7). |
| **Is the webhook secure?** | "Signed with a shared secret (SHA-256). A wrong signature is rejected." |
| **Cost?** | "About $1.20 a day for the project server, covered by credits. Actions is $0 for a public repository." |
| **What didn't you do?** | "Terraform, blue/green deploys, an image registry and security scans. They're in the manual's limitations section." |

---

## Who shares the screen, at a glance
| Time | Screen | Shared by |
|---|---|---|
| 0:00–1:00 | Deck slides 1–2 | BD |
| 1:00–5:00 | Issue #7, then the terminal | SD |
| 5:00–6:00 | Actions (SD), then Jenkins (BD) | SD → BD |
| 6:00–9:30 | Jenkins stages (BD), then the Actions run (SD) | BD → SD |
| 9:30–11:30 | Jenkins Build Now and Grafana | BD |
| 11:30–13:00 | The ZIP, diagrams and PDF | SD |
| 13:00–14:30 | Deck slides 8–9 | SD → BD |
| 14:30–17:00 | Deck slide 10, then the repo files | BD and SD |
| 17:00–20:00 | Deck slides 11, 14, 13 and Q/A | BD / SD |

Slides 3–7 and 12 are **not shown live**. They are the fallback if a tool is down: they show the same steps from earlier builds.
Say so if you use them: "this is from an earlier build".
