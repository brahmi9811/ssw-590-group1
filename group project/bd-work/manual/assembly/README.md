# Assembling the final project chapter into the manual (T12)

The manual (repository `group1-manual` on Gitea, local clone `E:\git-repos\ssw590\group1-manual`) has one rule for chapters: **one chapter = one file `devops<Name>.tex`, starting with `\chapter{...}`, no `\input` of fragments** (`devopsAIAgentGuide.tex`). SD and BD write their **regions** in separate files in this repository; the scripts here merge them into `devopsPipeline.tex` and prepare the five side changes the manual needs. **Never edit `devopsPipeline.tex` by hand; edit the region files and run the scripts again.**

## What is here
| File | What it does |
|---|---|
| `assemble_pipeline_chapter.py` | Merges the regions of `sd-work/manual/devopsPipeline-sd-sections.tex` and the three `bd-work/manual/devopsPipeline-bd-*.tex` files into `out/devopsPipeline.tex` in the chapter's order (head, 1 overview, 2 to 4, 5 CI/CD with GitHub Actions and Jenkins, 6, 7, 8, 9, 10 SWOT with the comparison, 11, 12, 13, then the evidence listings and figures). Checks: every `\ref`, `\FigRef` and `\ListRef` has a label, every evidence file exists, counts the `\StatusPending` and `\Todo` marks. |
| `apply_to_manual.py` | Applies the chapter and the side changes to a manual clone. Dry run by default; `--apply` writes. Idempotent. Never runs git. |
| `patches/history-row.tex` | The new row 1.6 at the top of `devopsDocumentHistory.tex`. |
| `patches/hosts-rows.tex`, `patches/passwords-rows.tex`, `patches/hosts-passwords-note.tex` | The two new Hosts rows (`pipeline.`, `load.`), eight Passwords hints rows and the change note for `devopsHostsPasswords.tex`; the script also changes the Gitea host's instance type to `t3.large`. |
| `patches/ai-prompt-log-record.tex` | The record for BD's part (with the mistakes and corrections) appended to `devopsAIPromptLog.tex`. |
| `patches/glossary-additions.tex` | Five glossary entries (GitHub Actions, build agent, changelist, V-curve, reverse documentation). |
| `out/devopsPipeline.tex` | The assembled chapter (generated; committed so SD and BD can read it). |

The script also copies the evidence files the chapter shows (51 so far) into the manual's `evidence/` folder; the numbers 500 to 603 do not collide with the manual's own (highest: 291). It changes `devopsITManual.tex` (adds `\include{devopsPipeline}` after the Support Desk chapter, `\DocumentVersion` 1.5 to 1.6, `\DocumentDate`).

## Steps (BD, in PowerShell; SD's sections must be final first)
1. **Regenerate** (any time a region file changed):
   ```powershell
   cd "E:\git-repos\ssw590\ssw-590-group1\group project\bd-work\manual\assembly"
   python assemble_pipeline_chapter.py
   ```
   It must end with no "LABELS referenced but not defined" and no "EVIDENCE files ... missing" lines. Expect some `PENDING marks` (the demo run, the demo issue); the `TODO marks` must be **0** before the final build.
2. **Branch from the latest `main`.** Assignment 9 (version 1.5) was merged into `main` on Dec 7, 2026 (pull request #4, merge commit `2f216a2`), so `main` is the base:
   ```powershell
   cd E:\git-repos\ssw590\group1-manual
   git status                      # must be clean
   git switch main; git pull
   git switch -c final-project-pipeline
   ```
3. **Dry run, then apply** (use the date of the final build; the Document History row and the Hosts and Passwords "Last updated" use it):
   ```powershell
   cd "E:\git-repos\ssw590\ssw-590-group1\group project\bd-work\manual\assembly"
   python apply_to_manual.py --manual E:\git-repos\ssw590\group1-manual --date "December 15, 2026"
   python apply_to_manual.py --manual E:\git-repos\ssw590\group1-manual --date "December 15, 2026" --apply
   ```
4. **Build the whole manual** (about 1 to 3 minutes on this PC; MiKTeX and Pygments are installed; or `ci/local-build.sh` with Docker):
   ```powershell
   cd E:\git-repos\ssw590\group1-manual
   latexmk -pdf -shell-escape -interaction=nonstopmode devopsITManual.tex
   ```
   Then check the log for `! LaTeX Error`, `undefined` and `Overfull` in the new chapter, and look at the chapter's pages in the PDF.
5. **Resolve every red `[TODO: ...]`** (they are in the Passwords rows and the prompt log): they are the facts only you or SD can state (where the Jenkins password is kept, whether SD has a Jenkins account or SSH access on the project server, MFA of `sakd0507`, SD's review). Edit `patches/passwords-rows.tex` or `patches/ai-prompt-log-record.tex` here, run `apply_to_manual.py --apply` again (it skips what is done; to re-apply a changed patch, delete that row's text in the manual first or reset the branch with `git restore .`), and rebuild.
6. **Commit and push to Gitea yourself** (the manual's Gitea Actions workflow builds the official PDF on every push and publishes the artifact `it-manual-pdf`):
   ```powershell
   git add -A
   git commit -m "Final project chapter: Configuring and Running the DevOps Pipeline (version 1.6)"
   git push -u origin final-project-pipeline
   ```
   Open the pull request on Gitea; SD reviews (she must read the Hosts and Passwords rows and the prompt log record); merge; the build of `main` is the PDF to submit. **Do the last build by the evening of December 15** (the report is due December 16, 11:59 pm).

## Still open before the final build
- SD's sections final (and her evidence 514 and later, the demo issue number and link, her demo steps).
- The `\Todo` items above; the `\StatusPending` items that become real (the demo push's Jenkins build, the demo run, the issue).
- The Document History row cites "evidence 500--603": update the range if more evidence is added.
- Read the built PDF once, start to end, for the chapter's pages.
- **After the rehearsal (issue #6) and the demo (issue #7):** the tests go from 16 to 17 to 18 and `main` gets two more versions. Update in BD's regions: the Jenkins build table (section 5: the rehearsal and demo builds), "16 tests" in the overview, the comparison and section 11 (`run_tests.py`), "versions 1.0.7 to 1.0.12" in the overview, the Jenkins section and the comparison, and the evidence range in the Document History row; SD updates hers (sections 2, 3, 6, 7 and the demo items still marked PENDING).
