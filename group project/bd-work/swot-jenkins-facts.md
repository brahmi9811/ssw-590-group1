# Jenkins facts for the SWOT (BD), measured the same way as SD's GitHub Actions facts (evidence 507)

Every number comes from a log, an API or a file; nothing is estimated unless marked. Times in New York.

## Setup time (wall clock, Nov 30, 2026)
| Step | Time | Source |
|---|---|---|
| Instance launched | 7:20 PM (00:20:15 UTC Dec 1) | AWS `LaunchTime` of i-08cd92f1471cd9579 |
| Files copied to the server | 9:18 PM | evidence 552 (server clock 02:18 UTC) |
| Stack up, both certificates | ~10:00 PM | evidence 553 (certificate notBefore 03:01 UTC) |
| Agent connected | 11:21 PM | evidence 556 (agent log 4:21 AM UTC) |
| **Instance to working agent** | **4 h 00 min 54 s** | evidence 559 (the two timestamps above); includes three problems met and fixed (553) and breaks; not counting the files prepared on Nov 20 and Nov 30 (Compose, Caddyfile, agent image, Jenkinsfile) |

GitHub Actions needed no server: the workflow ran the first time it was pushed (SD, evidence 500).

## Problems met only because we host Jenkins (maintenance cost)
1. Compose v5 needs buildx >= 0.17; the OS ships 0.12.2 (553).
2. Windows `scp` produced world-writable folders on the server (552).
3. No stage view in `workflow-aggregator`; Pipeline Graph View added and every plugin version pinned for Jenkins 2.580.2 (75 plugins resolved).
4. No swap on a 4 GB instance; Jenkins flags it (557); 2 GB swap added (560). Idle, the stack uses 1.3 GB of 3.8 GB.
5. A crawler reached the new HTTPS name within seconds of the certificate being issued (553): the server is exposed to the internet the moment it exists.
6. Zombie processes: after four builds the agent container held 44 finished `sh` and `git` processes that were never cleaned up (Dec 3), because the inbound-agent image runs Java as PID 1 with no init process. Fixed with `init: true` in Compose. GitHub-hosted runners are thrown away after each job, so this class of problem does not exist there.
7. The agent's secret is passed on the command line (`-secret ...`), so any process listing on the host shows it (found Dec 3 while checking item 6). Jenkins derives the secret from the node name, so rotating it meant a new node (`build-agent-2`), a new `.env` entry and deleting the old node (evidence 579): about 15 minutes of work that has no equivalent with GitHub-hosted runners.
8. Grafana ran on its default admin password from Dec 1 to Dec 3: Compose mounts a secret file with its host mode, the file was 600 and Grafana runs as uid 472, so it could not read the password (its log: "Permission denied"). Found when BD first logged in on Dec 3; fixed (file 644 in a 700 folder, `setup-env.sh` corrected, password reset). Contained by Caddy: from outside the two team addresses only `/login`, `/public/*` and `/api/health` answer, so a session could not have been used (evidence 576). Grafana's log since its first start (Dec 1) holds no login attempt from any other address: every POST to `/login` came from BD's own address (BD checked Dec 3). Not Jenkins itself, but part of running our own monitoring next to it.

## Pipeline code size
| File | Lines | Non-blank, non-comment | Source |
|---|---|---|---|
| `Jenkinsfile` | 142 | 118 | SD's count in evidence 507 |
| `.github/workflows/pipeline.yml` | 101 | 83 | evidence 507 |
Jenkins also needs its server configuration. Counted Dec 3 in `deploy/` (14 files, without its README and the dashboard): **415 lines, 315 without blank lines and comments**; largest `docker-compose.yml` 124 (106), `create-project-server.ps1` 63 (49), `setup-env.sh` 47 (36). The generated Grafana dashboard adds 474 lines of JSON.

## Run times
| Build | Commit | Version | Duration | Trigger | Source |
|---|---|---|---|---|---|
| #1 | 9beac87 | 1.0.7 | 1 min 19 s total; stages 17 s (11:59:15 to 11:59:32); 63 s waiting for the agent's executor before the first step (cause being checked) | Build Now | evidence 562, 564 |
| #2 | 9beac87 | 1.0.7 | 1 min 1 s | Build Now | evidence 565, 566 |
| #3 | 9beac87 | 1.0.7 | 41 s | Build Now | evidence 565, 566 |
| #4 | 7a84e3f | 1.0.8 | 19 s; first step 10 s after the push (about 5 s of it the default quiet period); stages 17 s; no executor wait | **GitHub webhook** (push 7:37:07 PM, build 7:37:16 PM) | evidence 570, 571, 574 |
| #5 | 7a84e3f | 1.0.8 | about 21 s | Build Now (load-view rehearsal) | evidence 577, 578 |
| #6 | 2e40906 | 1.0.9 | 26 s; started 10 s after the merge; first build on `build-agent-2` | **GitHub webhook** (merge of PR #3) | evidence 580, 581 |
| #7 | 1e7ac6d | 1.0.10 | 17 s | **GitHub webhook** (merge of PR #4, Dec 5) | evidence 582 |

Average of #1 to #3: 60.3 s (Actions: 105.5 s average over 8 runs, evidence 507). Build #1 contains 63 s of waiting for the executor; the stage work itself was 17 s (562). The wait shrank from build to build and was gone in build #4 (571), so it was a first-builds effect on the newly connected agent, not something every build pays. The stage work is a steady 17 s.

**Third push, both tools (Dec 5, merge 1e7ac6d, 1.0.10):** Jenkins build #7 took 17 s; Actions run #13 took 1 min 6 s, its fastest run, because both apt installs were quick (Reverse documentation 13 s, Compile LaTeX 36 s; 583). Actions times so far: 1 min 6 s to 1 min 56 s when the mirrors are healthy, 20 min (cancelled) when one hung; Jenkins: 17 to 26 s after the first builds.

**Second push, both tools (Dec 3, merge 2e40906, 1.0.9):** Jenkins build #6 started 10 s after the merge and took 26 s; Actions run #11 started after 4 s and took 1 min 48 s (581). The hosted runner's queue time varies (3 min for run #9, 4 s for run #11); SD's run #10 attempt 1 hung in `apt-get` until the 20-minute timeout.

**Same push, both tools (Dec 3, commit 7a84e3f, 1.0.8):** Jenkins finished at 7:37:35 PM, 28 s after the push. GitHub Actions run #9 started at 7:39:58 PM (about 3 min waiting for a hosted runner) and took 1 min 50 s, finishing at 7:41:48 PM, about 4 min 41 s after the push (572; times from the GitHub API). Both report 1.0.8.

First comparison for the same commit: GitHub Actions runs took 98 to 116 s, of which about 82 s install tools (507); the Jenkins stages took 17 s because the agent image already holds every tool. The price is the 4-hour setup (559) and a server that runs all the time.

## Cost
| Item | Amount | Source |
|---|---|---|
| t3.medium + 30 GB gp3 + Elastic IP | [PENDING: AWS Billing after a few days] | Billing console |
| GitHub Actions | 14 Linux minutes in the billing period starting Dec 1 UTC: $0.08 gross at the list price of $0.006 per minute, **billed $0** (public repository); storage 0.01 GB-hr | SD, evidence 507; GitHub usage page, evidence 558 |

## Security facts
- Update notice right after setup: Jenkins 2.580.3 LTS (released Nov 25, 2026) available while 2.580.2 runs. Its changelog lists only dependency updates (asm, Node.js, Spring Framework and Spring Security BOMs, Guava), no security fix, so we stay on 2.580.2 for the demo (no change during the freeze). Keeping a self-hosted server current is our job: GitHub updates its runners itself.
- Plugin warnings shown by Jenkins after setup: **none** (BD checked Manage Jenkins, Nov 30, 2026, with the 7 pinned plugins and their 68 dependencies)
- The agent mounts the host Docker socket (root-equivalent); only this repository's `main` is built, never pull requests from forks.
- Jenkins and Grafana answer only the two team addresses; the public sees the login page and the webhook path (Caddyfile).
