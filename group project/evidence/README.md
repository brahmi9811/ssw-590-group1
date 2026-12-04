# Group final project evidence (SD 500-549, BD 550-599)

| # | File | What it shows | Task | Time (New York) |
|---|---|---|---|---|
| 500 | `500-actions-pr1-version-merge-commit-fix-sd-2026-11-30.txt` | GitHub Actions runs #1 and #3 on PR #1: 1.0.4 from the merge commit, then 1.0.5 = branch commit after the fix | T3, T7 | Nov 30, 7:12 and 7:17 PM |
| 501 | `501-actions-run7-failing-test-branch-sd-2026-11-30.txt` | Run #7 on `sd/t4-failing-test`: Test fails 1 of 16, later steps skipped, no artifact | T4 | Nov 30, 7:56 PM |
| 502 | `502-tests-pass-on-main-fail-on-t4-branch-local-sd-2026-11-30.txt` | Local: 16 pass on main f3f9a7c (1.0.5); 1 fails on 22f8eba (1.0.6) | T4 | Nov 30, 8:15 PM |
| 503 | `503-pyreverse-reverse-documentation-local-sd-2026-11-30.txt` | Local: `scripts/reverse_doc.sh` with pinned Pylint on f3f9a7c, 7 classes, module imports | T5 | Nov 30, 8:15 PM |
| 504 | `504-pyreverse-class-diagram-f3f9a7c-sd-2026-11-30.png` | Class diagram from 503 | T5 | Nov 30, 8:15 PM |
| 505 | `505-pyreverse-package-diagram-f3f9a7c-sd-2026-11-30.png` | Package diagram from 503 | T5 | Nov 30, 8:15 PM |
| 550 | `550-project-server-created-bd-2026-11-30.txt` | Project server created by BD's script (t3.medium, `g1-project-sg` with 2 SSH rules, Elastic IP 35.153.84.26); read-only checks of the instance, Docker and DNS | T13 | Nov 30, evening |
| 551 | `551-actions-run8-main-1.0.7-bd-2026-11-30.png` | GitHub Actions run #8 on `main` after PR #2 (rebase merge): TwinTrack 1.0.7, commit 9beac87, 16 tests pass, 1m 49s, 1 artifact | T6, T7, T3 | Nov 30, evening |
| 552 | `552-deploy-copied-to-server-bd-2026-11-30.txt` | `deploy/` copied to the server; world-writable folder modes and a stray empty folder found and fixed | T13 | Nov 30, 9:18 PM |
| 553 | `553-stack-up-https-bd-2026-11-30.txt` | Compose v5.7.2 + buildx v0.38.2 installed; stack up (5 containers); Let's Encrypt certificates for both names; redirects, certificate and webhook receiver checked from outside; three problems met and fixed | T13 | Nov 30, ~10:00 PM |
| 554 | `554-jenkins-unlock-page-https-bd-2026-11-30.png` | https://pipeline.ssw590-g1.tech: the new Jenkins "Unlock Jenkins" page over HTTPS, no browser warning (certificate details in 553) | T13, T6 | Nov 30, ~10:10 PM |
| 555 | `555-grafana-login-https-bd-2026-11-30.png` | https://load.ssw590-g1.tech: Grafana login page over HTTPS, no browser warning (certificate details in 553) | T13, T8 | Nov 30, ~10:10 PM |
| 556 | `556-jenkins-agent-connected-bd-2026-11-30.txt` | Agent image built on the server (109 s), node secret stored only in `.env`, `build-agent` connected over WebSocket; 6 containers up | T6, T13 | Nov 30, 11:21 PM |
| 557 | `557-jenkins-nodes-build-agent-online-bd-2026-11-30.png` | Jenkins Nodes page: `build-agent` online, disk 23.79 GiB free, swap 0 B flagged | T6, T13 | Nov 30, ~11:22 PM |
| 558 | `558-github-actions-usage-billed-0-bd-2026-11-30.png` | GitHub billing usage (period Dec 1 to 31, 2026, UTC), repository ssw590-g1-devops-pipeline: Actions Linux 14 min at $0.006/min = $0.08 gross, storage 0.01 GB-hr, **billed $0** (public repository); Jenkins showed no plugin security warnings after setup (BD checked Manage Jenkins) | T10 | Nov 30, ~11:40 PM |
| 559 | `559-jenkins-setup-time-bd-2026-11-30.txt` | Setup time: instance launch 7:20:15 PM (AWS LaunchTime) to agent connected 11:21:09 PM (agent log) = 4 h 00 min 54 s, with what is and is not included | T10 | Nov 30 |
| 560 | `560-swap-2gb-added-bd-2026-11-30.txt` | 2 GB swap added (Jenkins flagged 0 B swap); idle memory 1.3 GB used of 3.8 GB, 2.25 GB available | T13 | Nov 30, ~11:50 PM |
| 561 | `561-jenkins-nodes-swap-2gib-bd-2026-11-30.png` | Nodes page after the swap: `build-agent` and Built-In Node show 2.00 GiB free swap, no warning; 21.79 GiB free disk | T13 | Nov 30, ~11:55 PM |
| 562 | `562-jenkins-build1-console-bd-2026-11-30.txt` | Jenkins build #1 console: 1.0.7 from 9beac87 (same as Actions run #8), 16 tests pass, diagrams, PDF, ZIP, health check 1.0.7, artifact archived; stages 17 s, a 63 s wait for the executor before the first step (cause being checked) | T6, T3 | Nov 30, 11:58 PM |
| 563 | `563-jenkins-build1-stages-graph-bd-2026-11-30.png` | Pipeline Graph View of build #1: Checkout, Version, Build, Test, Reverse documentation and the rest, all green; description "commit 9beac87" | T6 | Nov 30, ~midnight |
| 564 | `564-jenkins-build1-page-artifact-tests-bd-2026-11-30.png` | Build #1 page: `twintrack-1.0.7.zip` (275.18 KiB), revision 9beac87, Tests (no failures), took 1 min 19 s | T6 | Nov 30, ~midnight |
| 565 | `565-jenkins-builds-1-3-same-commit-bd-2026-11-30.png` | Job page: builds #1, #2, #3, all 1.0.7, commit 9beac87, green | T6, T10 | Nov 30, ~midnight |
| 566 | `566-jenkins-build-time-trend-1-3-bd-2026-12-01.png` | Build Time Trend: #1 1 min 19 s, #2 1 min 1 s, #3 41 s, all 1.0.7 (commit 9beac87), all started at 11:58 PM | T10 | Dec 1, 12:13 AM |
| 567 | `567-jenkins-credential-webhook-secret-bd-2026-12-03.png` | Jenkins Global credentials: Secret text `github-webhook-secret` ("GitHub webhook shared secret (TwinTrack)"); the value is never shown | T13 | Dec 3, ~7:30 PM |
| 568 | `568-jenkins-github-shared-secret-bd-2026-12-03.png` | Manage Jenkins → System → GitHub → Advanced: Shared secret = that credential, signature algorithm SHA-256; no GitHub server or token configured | T13 | Dec 3, ~7:30 PM |
| 569 | `569-github-webhook-ping-200-bd-2026-12-03.png` | GitHub webhook (hook 720343255) to `https://pipeline.ssw590-g1.tech/github-webhook/`, `application/json`, signed (`X-Hub-Signature-256`): ping delivered, Response 200 in 0.67 s | T13 | Dec 3, 7:35 PM |
| 570 | `570-jenkins-build4-webhook-1.0.8-bd-2026-12-03.png` | Jenkins build #4 page: "#4 1.0.8", **Started by GitHub push by brahmi9811**, revision 7a84e3f (main), `twintrack-1.0.8.zip` (275.66 KiB), tests no failures, took 19 s | T13, T6 | Dec 3, ~7:40 PM |
| 571 | `571-jenkins-build4-console-webhook-bd-2026-12-03.txt` | Build #4 console: started by the webhook, 1.0.8 from 7a84e3f, 16 tests pass, PDF, ZIP, health check 1.0.8; first step 10 s after the push, stages 17 s, no executor wait | T13, T6, T10 | Dec 3, 7:37 PM |
| 572 | `572-actions-run9-1.0.8-bd-2026-12-03.png` | GitHub Actions run #9 for the same push: "TwinTrack 1.0.8 (commit 7a84e3f)", tests PASS 16/16, 1 artifact, 1 min 50 s | T13, T10 | Dec 3, ~7:42 PM |
| 573 | `573-github-webhook-deliveries-ping-push-bd-2026-12-03.png` | Webhook Recent Deliveries: ping (7:35:31 PM) and push (7:37:07 PM), both green | T13 | Dec 3, ~7:40 PM |
| 574 | `574-github-webhook-push-delivery-200-bd-2026-12-03.png` | Push delivery: POST to `/github-webhook/`, `X-Github-Event: push`, signed with `X-Hub-Signature-256`, ref main, 9beac87 → 7a84e3f, Response 200 in 0.06 s (cropped above the owner's e-mail address) | T13 | Dec 3, ~7:40 PM |
| 575 | `575-grafana-build-load-dashboard-idle-bd-2026-12-03.png` | Provisioned dashboard "TwinTrack build load" (folder TwinTrack), 5 s refresh, Prometheus every 5 s (D9): CPU 2.9 %, memory 46.7 %, load 0.0, swap 6.7 MiB; the spikes at about 7:52 and 8:04 PM are the agent recreate and the Grafana restarts, not builds | T8 | Dec 3, ~8:07 PM |
| 576 | `576-grafana-users-admin-only-bd-2026-12-03.png` | Grafana users after the admin password was set: one user, `admin`, last active 2 minutes (BD) | T13 | Dec 3, ~8:07 PM |
