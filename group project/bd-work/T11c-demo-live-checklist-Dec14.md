# Live demo checklist, Mon Dec 14, 2026, 6:30 pm (BD and SD)

Follow this page. The words to say are in `sd-work/DEMO-SCRIPT-Dec14.md`. **The deck is kept to a minimum: the demo is live.**
Today's numbers: main is at count 13 (1.0.13, 16 tests); the #7 push becomes **count 14, version 1.0.14, 17 tests**. If #6 was pushed first it is 1.0.15 and 18 tests: say the number the screen shows.

## A. Checks before the call (do them now; tick each)

### BD
- [ ] Deck uploaded to Canvas (Final Project Demo -- Group). Uploads can be replaced.
- [ ] `https://pipeline.ssw590-g1.tech/login` and `https://load.ssw590-g1.tech/login` answer (a 403 on the next pages means a stale address: switch to the address in the allowlist).
- [ ] Jenkins: signed in; node **build-agent-2** is online (Manage Jenkins, Nodes); last build **#11 (1.0.13)** is green.
- [ ] GitHub, Settings, Webhooks: the last delivery is **green** (a green delivery proves the secret and the path work).
- [ ] Grafana "TwinTrack build load": Last 5 minutes, refresh 5 s, panels show data.
- [ ] Optional SSH check: `ssh -i "$HOME\.ssh\g1-project.pem" ec2-user@35.153.84.26 "docker ps --format '{{.Names}} {{.Status}}'"` lists six containers up (jenkins, the agent, caddy, prometheus, node-exporter, grafana).
- [ ] The manual PDF open in a tab: `E:\g1-backup\it-manual-pdf\IT-manual+build.26.b36b575.pdf`, at the two SWOT charts (backup for the SWOT slides).
- [ ] Notifications off; browser zoom about 125 %; the stopwatch ready.
- [ ] Screenshot folder ready (evidence numbers start at **613**); `Win+Shift+S` works.

### SD
- [ ] `git checkout main && git pull --rebase`; `git rev-list --count HEAD` prints **13**.
- [ ] `git status -s` lists exactly four changed files: `board.py`, `test_board.py`, `test_api.py`, `architecture.tex`. Do **not** run `git apply` again. Do **not** commit before the demo.
- [ ] Issue #7 is open (signed in as sakd0507); the comment text is ready to paste.
- [ ] Tabs in order: issue #7, repository, Actions, Finder on Downloads.
- [ ] Her Jenkins page `/job/twintrack/` opens from the presenting laptop.

### Both
- [ ] **One laptop** has the microphone on and shares the screen; the other has its sound muted or uses headphones (two laptops in one room echo).
- [ ] Screen-share switching agreed: SD shares for the issue, terminal, Actions and files; BD shares for Jenkins, Grafana and the config files (see the table in the script).
- [ ] The slide deck is open in a tab, **not** the first thing shown.

## B. The run, with the deck kept to a minimum

| Time | Show | Who | Deck? |
|---|---|---|---|
| 0:00 | One spoken sentence over the repository page: one pipeline, two tools, the same commit, the same version | BD | no (slide 1 only if asked) |
| 1:00 | Issue #7, paste the comment, point at the time | SD | no |
| 3:00 | Terminal: `git diff --stat`, commit, `git rev-list --count HEAD` (14), push | SD | no |
| 5:00 | Actions run appears (SD); Jenkins build appears, "Started by GitHub push" (BD) | SD, BD | no |
| 6:00 | Jenkins stages, tests PASS 17, version 1.0.14, ZIP (BD); Actions run summary (SD); issue #7 closes | BD, SD | no |
| 9:30 | Build Now, then Grafana, Last 5 minutes: the CPU, disk and network bump | BD | no |
| 11:30 | Downloaded ZIP, diagrams, architecture PDF (reverse documentation) | SD | no |
| 13:00 | SWOT: **slides 8 and 9** (or the two charts in the manual PDF) | SD, BD | yes, 2 slides |
| 14:30 | Configuration files: open `pipeline.yml`, `Jenkinsfile`, `scripts/`, `deploy/docker-compose.yml`, `Caddyfile` live; slide 10 only if time allows | BD, SD | optional |
| 17:00 | Q/A; slide 11 (comparison) or 13 (problems) only if asked | both | on demand |

If something is late or slow, cut in this order: the slide 10, then the reverse-documentation step to the one diagram, then two of the config files.

## C. What to capture for the report (BD takes screenshots; SD saves hers from 516)
1. Issue #7 with the comment and its time; the closed issue after the push.
2. The commit (message with "closes #7") and the terminal showing count 14.
3. Jenkins "Started by GitHub push"; the Actions run "triggered via push"; the green webhook delivery.
4. Jenkins Stages (all eight stages green); the Actions step list and summary.
5. Tests: "PASS, 17 run" in both tools.
6. The ZIP `twintrack-1.0.14.zip`, the version in the build name, the checksum, and the Docker image health version.
7. The diagrams inside the ZIP or the architecture PDF.
8. Grafana during Build Now (CPU, disk, network).
9. Write down: the push time, the Jenkins build number, the Actions run number, the start delays, the durations.

## D. Fallbacks (from the run sheet)
| What breaks | What to do |
|---|---|
| Jenkins did not start | press **Build Now**; show the webhook's last green delivery |
| Actions did not start or is slow | **Run workflow**; show it at the end; say "from an earlier build" and use run #16 (1.0.12) as the pattern |
| The push is refused | `git pull --rebase`, push again; never force-push |
| 403 on Jenkins or Grafana | the address changed; use the other laptop or tell BD to add it to the allowlist after the call |
| The Grafana bump is small | press Build Now once more |
| Over time | cut order in section B |

## E. After the demo
- [ ] BD: send the screenshots and the numbers (section C, item 9) to the AI assistant.
- [ ] BD: stop the project server (the assistant gives the commands). Do not stop it before the demo ends.
- [ ] Report: the demo run is the executed run in the chapter; update the counts and versions (1.0.14 and 17 tests), then build, review and upload (due Dec 16, 11:59 pm).
