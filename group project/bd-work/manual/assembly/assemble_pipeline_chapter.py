#!/usr/bin/env python3
"""Assemble the chapter "Configuring and Running the DevOps Pipeline" into ONE chapter file, devopsPipeline.tex.

The manual's rule (devopsAIAgentGuide.tex): one chapter = one file named devops<Name>.tex, starting with \\chapter{...}, no \\input of
fragments. SD and BD write their regions in separate files; this script merges them in the chapter's order and checks the result.
Re-run it whenever a region file changes:   python assemble_pipeline_chapter.py

Inputs (this repository, "group project/"):
  sd-work/manual/devopsPipeline-sd-sections.tex                 SD's regions (sections 2, 3, 4, 6, 7, 9, GitHub Actions, SWOT Actions, evidence 500-5xx)
  bd-work/manual/devopsPipeline-bd-overview-comparison.tex      BD: section 1 and the comparison
  bd-work/manual/devopsPipeline-bd-sections.tex                 BD: Jenkins, 8, 11, 12, 13 and evidence 550-6xx
  bd-work/manual/devopsPipeline-bd-jenkins-swot.tex             BD: SWOT of Jenkins
Output: bd-work/manual/assembly/out/devopsPipeline.tex   (copy it into the manual repository; see apply-to-manual.md)
"""
import re, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parents[3]          # .../group project
SD = ROOT / "sd-work/manual/devopsPipeline-sd-sections.tex"
BD1 = ROOT / "bd-work/manual/devopsPipeline-bd-overview-comparison.tex"
BD2 = ROOT / "bd-work/manual/devopsPipeline-bd-sections.tex"
BD3 = ROOT / "bd-work/manual/devopsPipeline-bd-jenkins-swot.tex"
OUT = ROOT / "bd-work/manual/assembly/out/devopsPipeline.tex"
EVID = ROOT / "evidence"

MARK = re.compile(r"^% ===== (SD|BD) region: (.*?) =====\s*$")


def regions(path):
    """Return {key: text}; the key is the marker text up to the first comma or parenthesis, lower-cased."""
    out, key, buf = {}, None, []
    for line in path.read_text(encoding="utf-8").splitlines():
        m = MARK.match(line)
        if m:
            if key is not None:
                out[key] = "\n".join(buf).strip("\n")
            key, buf = m.group(2).strip(), []
        elif key is not None and not line.startswith("% BD:"):
            buf.append(line)
    if key is not None:
        out[key] = "\n".join(buf).strip("\n")
    return out


def pick(regs, prefix):
    hits = [k for k in regs if k.lower().startswith(prefix.lower())]
    if len(hits) != 1:
        sys.exit(f"region starting '{prefix}': {len(hits)} found in {list(regs)}")
    return regs[hits[0]]


sd, b1, b2, b3 = regions(SD), regions(BD1), regions(BD2), regions(BD3)

HEAD = r"""% Assembled by assemble_pipeline_chapter.py from the regions of SD (sections 2, 3, 4, 6, 7, 9, the GitHub Actions part of 5 and its SWOT) and BD
% (head, sections 1, 5 Jenkins, 8, 10 Jenkins SWOT and comparison, 11, 12, 13). Edit the region files, not this file.
% ===== chapter head =====
\chapter{Configuring and Running the DevOps Pipeline}
\ChapterLabel{Pipeline}
\index{pipeline}\index{CI/CD}\index{V-curve}\index{GitHub Actions}\index{Jenkins}

\paragraph{In one paragraph.} This chapter documents the setup and the running of one DevOps pipeline for TwinTrack, a small Python service, with at least one tool for each step of the V-curve (Section~\ref{Section:pipelineOverview}). The pipeline runs in two CI/CD tools on the same commit, \emph{GitHub Actions} (hosted by GitHub) and \emph{Jenkins} (on a new AWS server of its own, separate from the Gitea server of the earlier chapters), and each run produces a versioned ZIP \texttt{twintrack-<major.minor.changelist>.zip} with the architecture documentation, the tool-generated diagrams and the test report inside. The two tools are compared with a SWOT chart each (Section~\ref{Section:pipelineSwot}); every number in the chapter is tied to evidence shown inside this PDF. The source is the public repository \href{https://github.com/brahmi9811/ssw590-g1-devops-pipeline}{\texttt{brahmi9811/}\allowbreak\texttt{ssw590-g1-devops-pipeline}}. SD owns Sections~\ref{Section:pipelineIssues}, \ref{Section:pipelineSourceControl}, \ref{Section:pipelineForwardDoc}, \ref{Section:pipelineTesting}, \ref{Section:pipelineDeployment} and~\ref{Section:pipelineReverseDoc} and the GitHub Actions parts; BD owns the Jenkins parts, the monitoring, the configuration files, the server and its cost and the limits; both wrote the overview, the SWOT charts and the comparison. \textbf{Access:} Jenkins and Grafana answer only the two team addresses (Section~\ref{Section:pipelineServer}); the grader sees them in the live demo and in the evidence of this chapter, and no password or secret is recorded here.
"""

CICD = r"""% ===== section 5, CI/CD tools (d) =====
\section{CI/CD tools (d)}\label{Section:pipelineCICD}
\index{CI/CD}
Two tools run the same pipeline: GitHub Actions and Jenkins. Both start on a push to \texttt{main}, both run the same eight stages in the same order (Checkout, Version, Build, Test, Reverse documentation, Compile LaTeX, Package, Archive) and each stage calls the same repository script, so the same commit gives the same version in both (Section~\ref{Section:pipelineOverview}). Section~\ref{Section:pipelineGitHubActions} describes the hosted workflow and Section~\ref{Section:pipelineJenkins} the self-hosted pipeline; their SWOT charts and the comparison are in Section~\ref{Section:pipelineSwot}.
"""

SWOT = r"""% ===== section 10, SWOT of the two CI/CD tools =====
\section{SWOT of the two CI/CD tools}\label{Section:pipelineSwot}
\index{SWOT}
The two tools of step d), GitHub Actions and Jenkins, are compared with one SWOT chart each, written from what we measured while running the same pipeline in both. The comparison after the charts puts the measured values side by side.
"""

parts = [
    HEAD,
    "% ===== BD region: section 1, overview =====\n" + pick(b1, "section 1"),
    "% ===== SD region: section 2 =====\n" + pick(sd, "section 2"),
    "% ===== SD region: section 3 =====\n" + pick(sd, "section 3"),
    "% ===== SD region: section 4 =====\n" + pick(sd, "section 4"),
    CICD,
    "% ===== SD region: section 5, GitHub Actions =====\n" + pick(sd, "section 5"),
    "% ===== BD region: section 5, Jenkins =====\n" + pick(b2, "section 5"),
    "% ===== SD region: section 6 =====\n" + pick(sd, "section 6"),
    "% ===== SD region: section 7 =====\n" + pick(sd, "section 7"),
    "% ===== BD region: section 8 =====\n" + pick(b2, "section 8"),
    "% ===== SD region: section 9 =====\n" + pick(sd, "section 9"),
    SWOT,
    "% ===== SD region: SWOT of GitHub Actions =====\n" + pick(sd, "section 10"),
    "% ===== BD region: SWOT of Jenkins =====\n" + pick(b3, "section 10"),
    "% ===== BD region: comparison of the two tools =====\n" + pick(b1, "comparison"),
    "% ===== BD region: section 11 =====\n" + pick(b2, "section 11"),
    "% ===== BD region: section 12 =====\n" + pick(b2, "section 12"),
    "% ===== BD region: section 13 =====\n" + pick(b2, "section 13"),
    "% ===== SD region: evidence listings and figures =====\n" + pick(sd, "evidence listings"),
    "% ===== BD region: evidence listings and figures =====\n" + pick(b2, "evidence listings"),
]
text = "\n\n".join(p.strip("\n") for p in parts) + "\n"
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(text, encoding="utf-8", newline="\n")
print(f"wrote {OUT.relative_to(ROOT)}: {text.count(chr(10))} lines")

# ---------- checks ----------
bad = 0
labels = set(re.findall(r"\\label\{([^}]+)\}", text)) | set(re.findall(r"\\ChapterLabel\{([^}]+)\}", text))
refs = set(re.findall(r"\\(?:ref|hyperref\[)\{?([^}\]]+)[}\]]", text))
for n in re.findall(r"\\FigRef\{(\d+)\}", text):
    refs.add(f"Fig:E{n}")
for n in re.findall(r"\\ListRef\{(\d+)\}", text):
    refs.add(f"Listing:E{n}")
missing = sorted(r for r in refs if r not in labels and not r.startswith("Chapter:") and not r.startswith("Table:Hosts"))
if missing:
    bad += 1
    print("LABELS referenced but not defined in the chapter:", ", ".join(missing))
files = re.findall(r"(?:includegraphics(?:\[[^\]]*\])?|inputminted(?:\[[^\]]*\])?\{[^}]*\})\{evidence/([^}]+)\}", text)
gone = [f for f in files if not (EVID / f).exists()]
if gone:
    bad += 1
    print("EVIDENCE files referenced but missing in group project/evidence:", gone)
print(f"evidence files used: {len(set(files))}")
for pat, name in ((r"\\StatusPending", "PENDING marks"), (r"\\Todo\{", "TODO marks (must be 0 in the submitted PDF)")):
    print(f"{name}: {len(re.findall(pat, text))}")
sys.exit(1 if bad else 0)
