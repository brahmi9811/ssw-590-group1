# SD's regions of the Assignment 9 chapter (rows 1, 3, 4)

- `devopsSupportDesk-sd-regions.tex`: the three SD regions (sections supportDeployment, supportWorkflow, supportTraceability), to replace
  the `% ===== SD region` blocks of `../../bd-work/manual/devopsSupportDesk-skeleton.tex` (labels unchanged).
- `devopsSupportDesk-assembled-test.tex`: the skeleton with these regions in place, as test-built.
- Needs in the manual repo: `evidence/250`-`259` (txt and jpg) and `config/zammad/env.dos-support.example` (= `../env.dos-support.example`).
- Links used: infra issue #10 / PR #11 (`zammad/` folder; the folder link works once #11 is merged), infra issue #9 (row 4).
- Test build (Nov 29, 2026, team image, CI command): exit 0, 293 pages; the only undefined references are BD's listings 280-283
  (her region adds them); one table 6 pt wide; no other overfull box in SD's regions.
- One `[PENDING SD]` remains on purpose: the resolution of ticket 79004 after BD's probe and outage.
