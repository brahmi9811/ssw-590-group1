# T2 draft: the demo issue, comment, change and commit (SD, Nov 30, 2026). To rehearse; nothing posted yet.

**Issue (created before the demo, so it is "existing"):**
Title: *The task summary should show how many high-priority tasks are still open*
Body: The /tasks summary counts tasks by status only. The team wants to see at a glance how many HIGH tasks are not done yet.
Acceptance: `/tasks` returns `summary.open_high`; a unit test covers it; the architecture document mentions it.

**Comment to post live (demo step 1):**
> Starting this now: I'm adding `open_high` (HIGH tasks not done) to `TaskBoard.summary()` and the API, a unit test for it,
> and one line in the architecture document. The pipeline will build, test and package it as the next version.

**Change (demo step 2):** `src/twintrack/board.py` (one line in `summary()`), `tests/test_board.py` (one test),
`docs/architecture.tex` (one sentence under "Workflow rules").

**Commit message:** `Show open high-priority tasks in the summary (closes #<issue>)`

**What the audience then sees:** GitHub Actions starts on the push; Jenkins starts from the webhook; both print the new
version (changelist +1), show the stages, the 17 tests passing, the diagrams, the PDF with the new sentence, and the ZIP
`twintrack-1.0.<n>.zip` with the new version.

Fallback: if a push does not trigger, "Run workflow" (Actions) and "Build Now" (Jenkins).
For the Q/A failing case: a branch where one assertion is wrong shows Test = FAIL and no Package step.
