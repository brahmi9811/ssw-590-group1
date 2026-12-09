# T2: the demo issue, comment, change and commit (SD, Nov 30, 2026; issues created Dec 7)

**Issue A (rehearsal): #6** https://github.com/brahmi9811/ssw590-g1-devops-pipeline/issues/6 (evidence 514)
Change: one test in `tests/test_models.py` (DONE -> TODO allowed, DONE -> IN_PROGRESS refused) and one sentence in `docs/architecture.tex` (the reopen is recorded in the task's history). Commit: `Test the reopen rule of a done task (closes #6)`. Comment: `Starting the rehearsal change: a unit test for the reopen rule and one sentence in the architecture document.`

**Rehearsal steps (Dec 9, on the call; change prepared in `rehearsal-issue6.patch`, tested: 17 tests pass, architecture.pdf builds with no overfull or underfull lines):**
1. Before: `cd ~/Downloads/g1-devops-pipeline && git checkout main && git pull --rebase && git rev-list --count HEAD` must print 13 and `git status -s` must be empty.
2. Post the comment on #6 (note the time, screenshot: evidence 516).
3. `git apply "$HOME/Downloads/ssw-590-group1/group project/sd-work/rehearsal-issue6.patch"`, then `PYTHONPATH=src python3 -m unittest discover -s tests` (17 OK).
4. `git commit -am "Test the reopen rule of a done task (closes #6)"`, then `git rev-list --count HEAD` must print 14 (commit: evidence 517).
5. `git pull --rebase && git push origin main` (start the stopwatch step); Brahmi shows Jenkins.
6. Actions tab: the run for the push, 17 tests, `twintrack-1.0.14` (evidence 518); download the ZIP, open the diagrams and architecture.pdf (evidence 519); issue #6 closed by the commit (evidence 520).

**Issue B (demo day): #7** https://github.com/brahmi9811/ssw590-g1-devops-pipeline/issues/7 (evidence 515)

**Issue (created before the demo, so it is "existing"):**
Title: *The task summary should show how many high-priority tasks are still open*
Body: The /tasks summary counts tasks by status only. The team wants to see at a glance how many HIGH tasks are not done yet.
Acceptance: `/tasks` returns `summary.open_high`; a unit test covers it; the architecture document mentions it.

**Comment to post live (demo step 1):**
> Starting this now: I'm adding `open_high` (HIGH tasks not done) to `TaskBoard.summary()` and the API, a unit test for it,
> and one line in the architecture document. The pipeline will build, test and package it as the next version.

**Change (demo step 2):** `src/twintrack/board.py` (one line in `summary()`), `tests/test_board.py` (one test),
`docs/architecture.tex` (one sentence under "Workflow rules").

**Commit message:** `Show open high-priority tasks in the summary (closes #7)`

**What the audience then sees:** GitHub Actions starts on the push; Jenkins starts from the webhook; both print the new
version (changelist +1), show the stages, the 17 tests passing, the diagrams, the PDF with the new sentence, and the ZIP
`twintrack-1.0.<n>.zip` with the new version.

Fallback: if a push does not trigger, "Run workflow" (Actions) and "Build Now" (Jenkins).
For the Q/A failing case: a branch where one assertion is wrong shows Test = FAIL and no Package step.
