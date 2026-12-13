# T11: demo run sheet (draft 1, Dec 7, 2026; BD and SD to agree, then rehearse twice with a stopwatch)

Demo: Mon **Dec 14, 2026**, 20 minutes **including Q/A** (Canvas: "Final Project Demo -- Group", due Dec 14, 11:59 pm). Rubric: 10 rows x 10 points + 5 bonus.
Times below are a proposal for a 17-minute demonstration and 3 minutes of Q/A (17:00 to 20:00; SD's comment of Dec 7: the first draft said 4 minutes of Q/A but the table gave 3); the rehearsals decide the real numbers.
Speaker letters are a proposal: **SD** = issue, commit, tests, versioning, Actions, reverse documentation; **BD** = Jenkins, server, load view, configuration; both = SWOT and Q/A.

## 0. Open questions to settle before the first rehearsal
1. **What is submitted on Canvas?** Settled by BD on Dec 7: a **PowerPoint (.pptx) upload**; the **same deck is presented live online in class** next to the live demo (the professor wants to see the real tools). The deck is SD's task, built from `T11b-demo-deck-script.md` (14 slides, notes with times and speakers). Upload by Dec 14, 11:59 pm; unlimited attempts.
2. **The demo slot:** date and time on Dec 14, live in class or on a call, and from which network (the address allowlist in `g1-project-sg` and `TEAM_IPS` must contain the presenting address; keep the school address until after the demo). [PENDING]
3. **Who shares the screen, and the network.** Settled by BD on Dec 7: SD is on the **same network and public address as BD**, which is in `TEAM_IPS` and in the security group, so either of us can open Jenkins and Grafana and no address needs to be added (SD's worry of Dec 7, a 403 from her home, does not apply). Still check it once: at the first rehearsal SD opens `https://pipeline.ssw590-g1.tech/job/twintrack/` from the machine she will present from; a login page means she is allowed, the text "Forbidden" means she is not. Keep the campus address in the allowlist until after the demo in case the home address changes. Who types and who shares at each step is decided at the first rehearsal.
4. **Two demo issues (created by SD on Dec 7, evidence 514, 515):** issue **#6 (A, rehearsal)**: the reopen rule of a done task has no unit test; change: one test in `tests/test_models.py` (done to todo allowed, done to in progress refused) and one sentence in `docs/architecture.tex`; commit "Test the reopen rule of a done task (closes #6)"; the tests go from 16 to 17. Issue **#7 (B, demo day)**: the `open_high` change; commit "Show open high-priority tasks in the summary (closes #7)"; the tests go from 17 to **18**. The demo version is `1.0.(git rev-list --count HEAD + 1)`, noted right before the demo (SD then updates slides 4 to 6).

## 1. The run, step by step (rubric row in brackets)
| Time | What | Who | What the audience sees | Evidence to fall back on | If it fails |
|---|---|---|---|---|---|
| 0:00 to 1:00 | Intro: one pipeline, two tools, same commit, `major.minor.changelist` | BD | the manual's overview figure or the repo README | `devopsPipeline-bd-overview-comparison.tex` | skip the slide, go to step 1 |
| 1:00 to 3:00 | **[1 Issue tracking]** open the existing GitHub issue, post the prepared comment | SD | the issue, the comment posted with its time | `sd-work/T2-demo-issue-and-commit.md` | paste the comment from the file; if GitHub is slow, refresh once |
| 3:00 to 5:00 | **[2 Version control]** make the change (one line in `board.py`, one test, one sentence in `architecture.tex`), commit `Show open high-priority tasks in the summary (closes #7)`, push to `main` | SD | the diff, the commit message, the push | the same file | if the push is refused (stale clone), `git pull --rebase` then push; never force-push |
| 5:00 to 6:00 | **[3 Pipeline trigger]** the push starts both tools by itself | BD and SD | Actions run appears; Jenkins build appears about 10 s later "Started by GitHub push" | evidence 570, 584 | if Jenkins did not start: **Build Now**; if Actions did not: **Run workflow** (Actions tab) |
| 6:00 to 9:30 | **[4 Build visibility, 5 Tests, 6 Versioned artifact]** show the stages (Jenkins Pipeline Graph View; Actions step list): Checkout, Version, Build, Test, Reverse documentation, Compile LaTeX, Package, Archive; the test line "PASS, 18 run"; the version `1.0.n`; the ZIP `twintrack-1.0.n.zip` and the image tag | BD (Jenkins), SD (Actions) | both runs side by side if possible; the version in the run summary and in the build name | evidence 563, 570, 572, 584, 585 | if Actions starts late or is slow (GitHub started run #9 3 min after the push and created run #10 9 min 24 s after its pull request opened; or a hung apt): finish on Jenkins, show Actions run #16 (1.0.12) as the pattern, return to the live run during Q/A |
| 9:30 to 11:30 | **[10 Cloud execution]** the load view on our server: by 9:30 the build of the 5:00 push is about 4 minutes old, so **press Build Now at 9:30 as the normal step** (SD's comment, Dec 7), with Grafana on "Last 5 minutes"; CPU, disk and network peak (the build is about 20 s); optional `docker stats` beside it | BD | the dashboard bump at the time of the build | evidence 578, 602 | if the bump is small, press **Build Now** once more (about 20 s) and point at the second bump |
| 11:30 to 13:00 | **[Bonus] Reverse documentation:** open the ZIP (SD has the artifact of the new run downloaded in a tab before the demo starts, or of the last run if it is not ready), show `diagrams/classes_twintrack.png` and the PDF | SD | the class and package diagrams generated by pyreverse from the new commit | evidence 504, 505 | show the file from the previous build's ZIP |
| 13:00 to 14:30 | **[7 SWOT]** the two charts from the manual PDF; one strength, one weakness, one threat for each, with a measured number | SD (Actions), BD (Jenkins) | Tables `PipelineSwotActions` and `PipelineSwotJenkins` | the manual PDF | read from the printed chart |
| 14:30 to 17:00 | **[8 Configuration files]** open and explain, one sentence each: `pipeline.yml`, `Jenkinsfile`, `Dockerfile`, `docker-compose.yml`, `Caddyfile`, `prometheus.yml`, `version.sh` | BD and SD | the files in the repo; the table in `deploy/README.md` | `deploy/README.md`, section 11 | if time is short, only the first three and say where the rest are listed |
| 17:00 to 20:00 | **[9 Demo quality]** Q/A (see below); the closing sentence | both | | | |

## 2. Rubric check: what proves each row
| # | Row | Shown by |
|---|---|---|
| 1 | Issue tracking | issue page and the posted comment (SD) |
| 2 | Version control | the commit and its message on GitHub (SD) |
| 3 | Pipeline trigger | both tools start from the push; Build Now and Run workflow as the manual path |
| 4 | Build visibility | the stage graph and the step list, including Compile LaTeX, Build and Package |
| 5 | Test execution | "PASS, 18 run" in both tools; the failing branch `sd/t4-failing-test` in Q/A |
| 6 | Versioned artifact | `twintrack-1.0.n.zip`, the image `twintrack:1.0.n`, the health check |
| 7 | SWOT | both charts |
| 8 | Configuration files | the files above, each tied to its stage |
| 9 | Demo quality | this sheet, two rehearsals, the fallbacks |
| 10 | Cloud execution | Grafana on our AWS server during the build |
| Bonus | Reverse documentation | the diagrams in the ZIP |

## 3. Before the demo (checklist, 30 minutes before; BD and SD each tick their part)
- [ ] **Network:** the presenting address is in `g1-project-sg` (SSH) and in `TEAM_IPS` of the project server; Jenkins and Grafana open from the presenting laptop (a stale address gives a 403).
- [ ] **Project server:** Jenkins login page 200; node `build-agent-2` online; Grafana dashboard loads on "Last 5 minutes"; Prometheus `up` is 1 for both jobs.
- [ ] **Webhook:** GitHub, Settings, Webhooks: the last delivery is green.
- [ ] **Repository:** local clone up to date (`git pull`), clean; `git rev-list --count HEAD` noted: the demo push becomes version `1.0.(count+1)`.
- [ ] **The demo issue** exists and is open; the comment and the commit message are in a text file ready to paste.
- [ ] **Credits and cost:** Billing, Credits, estimated remaining is positive (the assignments server was torn down on Dec 12-13, so only the project server runs; stop it after the demo).
- [ ] **The manual PDF** for the last tab: the CI build #26 is in `E:\g1-backup\it-manual-pdf` (the Gitea server no longer exists; the final PDF is built locally).
- [ ] **Screens:** browser zoom set so the dashboard fits; notifications off; tabs in order: issue, repo, Actions, Jenkins job, Grafana, manual PDF.
- [ ] **The ZIP download:** the artifact of the latest successful Actions run is downloaded and open in a file-manager tab (SD), for the reverse-documentation step.
- [ ] **A backup:** screenshots of every step (the evidence folder) on a USB stick or in a folder that opens offline.

## 4. Fallbacks for a failure in the room
| What breaks | What we do |
|---|---|
| The push does not start Jenkins | **Build Now** (it is the same pipeline); say that the webhook is the automatic path and show its last green delivery (evidence 574) |
| GitHub Actions starts late or hangs | start it first; show Jenkins while it waits; show run #16 (1.0.12) as the same result; the 8-minute step timeout now fails a hung apt instead of waiting 20 minutes |
| Jenkins or Grafana returns 403 | the presenting address is not in the allowlist: add it with the AWS console (security group) and `TEAM_IPS`, or use the school address; fall back to the screenshots 584, 602 |
| The server is down | show GitHub Actions live; show Jenkins and the load view from evidence 570, 584, 602 and say so |
| No network at all | the screenshots and the manual PDF; the commit can be rehearsed on the laptop with `scripts/run_tests.py` and `scripts/version.sh` |
| A test fails live | that is the Q/A case: show that Test = FAIL and no Package step; fix and push again (each push raises the version by one) |
| Over time | cut order: the configuration files down to three, the SWOT down to two quadrants each, the reverse documentation to the one diagram |

## 5. Q/A topics (prepare one sentence each)
- Why two tools on one pipeline, and why the same scripts (comparison, section "Comparison of the two tools").
- How the version is computed and why **Rebase and merge** keeps it equal in both tools (a merge commit adds one, a squash lowers it).
- Why the Jenkins job builds only `main` (no pull-request merge commit, no forks); the Docker socket risk.
- The webhook: signed with a shared secret; what happens if the secret is wrong (rejected); the public path versus the team-only paths.
- Cost: about $1.20 a day for the project server, covered by credits; the resize of the other server; what we would stop after grading.
- A failure we met: the Grafana default password for three days, the Network panel that read the wrong interface, the agent secret in a process listing, the hung package mirror.
- The planted fault: `sd/t4-failing-test` (Actions run #7, evidence 501): Test fails, later stages are skipped.
- What we did not do (Terraform, blue/green, registry, security scans): section "Limitations and future work".

## 6. Rehearsals (each with a stopwatch; write the result here)
| Rehearsal | Date | Total time | Slowest step | Problems and fixes |
|---|---|---|---|---|
| 1 | [PENDING] | | | |
| 2 | [PENDING] | | | |
