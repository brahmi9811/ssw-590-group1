#!/usr/bin/env python3
"""Apply the final project chapter and its side changes to a clone of the manual repository (group1-manual).

  python apply_to_manual.py --manual E:\\git-repos\\ssw590\\group1-manual --date "December 15, 2026"            # dry run: shows what would change
  python apply_to_manual.py --manual E:\\git-repos\\ssw590\\group1-manual --date "December 15, 2026" --apply    # does it

Run assemble_pipeline_chapter.py first. The script only edits files in the manual clone; it never runs git. Safe to run again (each change is skipped
when it is already there). Changes: devopsPipeline.tex (new chapter), devopsITManual.tex (include, version 1.6, date), devopsDocumentHistory.tex (row 1.6),
devopsHostsPasswords.tex (rows, notes, Gitea instance type), devopsAIPromptLog.tex (record), devopsGlossary.tex (entries), evidence/ (files the chapter shows).
"""
import argparse, pathlib, re, shutil, sys

ap = argparse.ArgumentParser()
ap.add_argument("--manual", required=True)
ap.add_argument("--date", required=True, help='the date of the version, for example "December 15, 2026"')
ap.add_argument("--apply", action="store_true")
a = ap.parse_args()

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[2]
M = pathlib.Path(a.manual)
CHAPTER = HERE / "out/devopsPipeline.tex"
P = HERE / "patches"
EVID = ROOT / "evidence"
if not (M / "devopsITManual.tex").exists():
    sys.exit(f"{M} does not look like the manual repository (no devopsITManual.tex)")
if not CHAPTER.exists():
    sys.exit("run assemble_pipeline_chapter.py first")

report = []
def read(p): return p.read_text(encoding="utf-8")
def snippet(name): return read(P / name).replace("@DATE@", a.date)
def write(p, text, what):
    report.append(what)
    if a.apply:
        p.write_text(text, encoding="utf-8", newline="\n")

def edit(path, fn, what):
    old = read(path)
    new = fn(old)
    if new is None or new == old:
        report.append(f"skip (already done): {what}")
    else:
        write(path, new, what)

# 1. the chapter file
new_chapter = read(CHAPTER)
target = M / "devopsPipeline.tex"
if not target.exists() or read(target) != new_chapter:
    write(target, new_chapter, "devopsPipeline.tex written (%d lines)" % new_chapter.count("\n"))
else:
    report.append("skip (identical): devopsPipeline.tex")

# 2. main file: include, version, date
def main_file(s):
    if "\\include{devopsPipeline}" not in s:
        s = s.replace("\\include{devopsSupportDesk}", "\\include{devopsSupportDesk}\n\\include{devopsPipeline}", 1)
    s = re.sub(r"(\\newcommand\{\\DocumentVersion\}\{)[^}]*(\})", r"\g<1>1.6\g<2>", s, count=1)
    s = re.sub(r"(\\newcommand\{\\DocumentDate\}\{)[^}]*(\})", lambda m: m.group(1) + a.date + m.group(2), s, count=1)
    return s
edit(M / "devopsITManual.tex", main_file, "devopsITManual.tex: \\include{devopsPipeline}, version 1.6, date")

# 3. document history: the newest row goes first
def history(s):
    if "/ 1.6 &" in s:   # already there: only refresh its date
        return re.sub(r"(?m)^[A-Za-z]+ \d+, \d{4}( / 1\.6 &)", lambda m: a.date + m.group(1), s, count=1)
    marker = "\\endhead \\bottomrule \\endlastfoot\n"
    if marker not in s:
        sys.exit("devopsDocumentHistory.tex: marker line not found")
    return s.replace(marker, marker + snippet("history-row.tex"), 1)
edit(M / "devopsDocumentHistory.tex", history, "devopsDocumentHistory.tex: row 1.6 at the top")

# 4. hosts and passwords
def hosts(s):
    s = s.replace("\\texttt{t3.xlarge} with a 60~GB gp3 disk (resized from", "\\texttt{t3.large} with a 60~GB gp3 disk (resized from", 1)
    s = s.replace("on November 28, 2026 for \\ChapterRef{SupportDesk}; same instance and Elastic IP)",
                  "on November 28, 2026 for \\ChapterRef{SupportDesk}, and down to \\texttt{t3.large} on December 6, 2026 after an EBS snapshot, because the stack uses at most 4.9~GiB and the AWS credits last longer (\\ListRef{600}); same instance and Elastic IP)", 1)
    parts = s.split("\\end{tabularx}")
    if len(parts) < 3:
        sys.exit("devopsHostsPasswords.tex: expected two tables")
    if "pipeline.ssw590-g1.tech" not in parts[0]:
        parts[0] = parts[0].rstrip("\n") + "\n" + snippet("hosts-rows.tex")
    if "Jenkins administrator on" not in parts[1]:
        parts[1] = parts[1].rstrip("\n") + "\n" + snippet("passwords-rows.tex")
    s = "\\end{tabularx}".join(parts)
    old_head = "\\textbf{Changes in this update (November 30, 2026, version 1.5):}"
    if old_head in s and "version 1.6)" not in s:
        s = s.replace(old_head, snippet("hosts-passwords-note.tex") + old_head.replace("in this update", "in the earlier update"), 1)
    else:   # already there: only refresh its date
        s = re.sub(r"(\\textbf\{Changes in this update \()[A-Za-z]+ \d+, \d{4}(, version 1\.6\))", lambda m: m.group(1) + a.date + m.group(2), s, count=1)
    s = re.sub(r"Last updated: [A-Za-z]+ \d+, \d{4}\.", "Last updated: " + a.date + ".", s, count=1)
    return s
edit(M / "devopsHostsPasswords.tex", hosts, "devopsHostsPasswords.tex: Gitea instance type, two Hosts rows, eight Passwords rows, change note")

# 5. AI prompt log
def prompt_log(s):
    out = s
    if "BD's Parts of the Final Project Chapter" not in out:
        out = out.rstrip("\n") + "\n" + read(P / "ai-prompt-log-record.tex")
    sd_file = ROOT / "sd-work/manual/ai-prompt-log-record-sd.tex"   # SD's own record, appended after BD's
    if sd_file.exists() and "SD's Parts of the Final Project Chapter" not in out:
        body = "\n".join(l for l in read(sd_file).splitlines() if not l.startswith("% "))
        out = out.rstrip("\n") + "\n\n" + body.strip("\n") + "\n"
    return out if out != s else None
edit(M / "devopsAIPromptLog.tex", prompt_log, "devopsAIPromptLog.tex: record appended")

# 6. glossary
def glossary(s):
    if "newglossaryentry{githubactions}" in s:
        return None
    return s.rstrip("\n") + "\n" + read(P / "glossary-additions.tex")
edit(M / "devopsGlossary.tex", glossary, "devopsGlossary.tex: five entries")

# 7. evidence files the chapter shows (the Hosts and Passwords rows cite 567, 568, 576, 579, 600 which the chapter already shows)
files = sorted(set(re.findall(r"evidence/([^}]+)\}", new_chapter)))
copied = 0
for f in files:
    src, dst = EVID / f, M / "evidence" / f
    if not src.exists():
        sys.exit(f"evidence file missing: {src}")
    if not dst.exists() or dst.read_bytes() != src.read_bytes():
        copied += 1
        if a.apply:
            dst.parent.mkdir(exist_ok=True)
            shutil.copyfile(src, dst)
report.append(f"evidence: {copied} of {len(files)} files copied or updated")

print(("APPLIED" if a.apply else "DRY RUN (nothing written)") + " to " + str(M))
for r in report:
    print(" -", r)
