// TwinTrack final demo deck (SSW 590 Group 1), built from bd-work/T11b-demo-deck-script.md.
// Run: npm install pptxgenjs@3.12.0, then  node build-demo-deck.js "../evidence" TwinTrack-final-demo-Group1.pptx  (from sd-work/)
const pptxgen = require("pptxgenjs");
const path = require("path");
const EV = process.argv[2];             // evidence folder
const OUT = process.argv[3];            // output .pptx
const img = (f) => path.join(EV, f);

const COL = { charcoal: "17252E", blue: "0B4F6C", teal: "0E7C7B", amber: "E8A33D", grey: "EEF3F5", white: "FFFFFF", ink: "1F2A30", muted: "5B6B73" };
const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";            // 10 x 5.625 in
pres.author = "Brahmi Dalvi and Sakshi Deshpande";
pres.title = "One pipeline, two tools";
pres.theme = { headFontFace: "Cambria", bodyFontFace: "Calibri" };

pres.defineSlideMaster({
  title: "DARK", background: { color: COL.charcoal },
  objects: [{ placeholder: { options: { name: "title", type: "title", x: 0.6, y: 1.2, w: 8.8, h: 1.0, fontFace: "Cambria", fontSize: 40, bold: true, color: COL.white, valign: "middle", align: "left", margin: 0.05 }, text: "" } }],
});
pres.defineSlideMaster({
  title: "CONTENT", background: { color: COL.white },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.5, y: 0.25, w: 9.0, h: 0.7, fontFace: "Cambria", fontSize: 28, bold: true, color: COL.charcoal, valign: "middle", margin: 0 }, text: "" } },
    { text: { text: "SSW 590 Group 1 | One pipeline, two tools", options: { x: 0.5, y: 5.25, w: 6, h: 0.25, fontFace: "Calibri", fontSize: 10, color: COL.muted, margin: 0 } } },
  ],
  slideNumber: { x: 9.0, y: 5.25, w: 0.5, h: 0.25, fontFace: "Calibri", fontSize: 10, color: COL.muted, align: "right" },
});

const T = (s, text, o) => s.addText(text, Object.assign({ isTextBox: true, fontFace: "Calibri", fontSize: 14, color: COL.ink, valign: "top", margin: 0.05 }, o));
const card = (s, x, y, w, h, fill) => s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.08, fill: { color: fill || COL.grey }, line: { color: fill || COL.grey } });
const pic = (s, f, x, y, w, pw, ph, alt) => { const h = w * ph / pw; s.addImage({ path: img(f), x, y, w, h, altText: alt }); s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { type: "none" }, line: { color: "C9D3D8", width: 0.75 } }); return h; };
const picAt = (s, file, x, y, w, pw, ph, alt) => { const h = w * ph / pw; s.addImage({ path: file, x, y, w, h, altText: alt }); s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { type: "none" }, line: { color: "C9D3D8", width: 0.75 } }); return h; };
const bullets = (items) => items.map((t, i) => ({ text: t, options: { bullet: { indent: 14 }, breakLine: i < items.length - 1, paraSpaceAfter: 6 } }));
const stat = (s, x, y, w, num, label, color) => { T(s, num, { x, y, w, h: 0.55, fontFace: "Cambria", fontSize: 30, bold: true, color: color || COL.teal }); T(s, label, { x, y: y + 0.55, w, h: 0.5, fontSize: 14, color: COL.ink }); };

// 1. Title
{
  const s = pres.addSlide({ masterName: "DARK" });
  s.addText("One pipeline, two tools", { placeholder: "title" });
  T(s, "TwinTrack: GitHub Actions and Jenkins build the same commit", { x: 0.6, y: 2.15, w: 8.8, h: 0.45, fontSize: 20, color: "CFE3E8" });
  T(s, "The same eight stages run in both tools", { x: 0.6, y: 3.0, w: 8.8, h: 0.3, fontSize: 14, color: "9FB4BC" });
  const st = ["Checkout", "Version", "Build", "Test", "Reverse doc.", "Compile LaTeX", "Package", "Archive"];
  st.forEach((n, i) => {
    const x = 0.6 + i * 1.11;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 3.35, w: 1.0, h: 0.55, rectRadius: 0.08, fill: { color: n === "Test" ? COL.amber : COL.teal }, line: { color: n === "Test" ? COL.amber : COL.teal } });
    T(s, n, { x, y: 3.35, w: 1.0, h: 0.55, fontSize: 14, bold: true, color: n === "Test" ? COL.charcoal : COL.white, align: "center", valign: "middle", margin: 0.02, fit: "shrink" });
  });
  T(s, "Brahmi Dalvi and Sakshi Deshpande  |  SSW 590, Group 1  |  Final project demo, December 14, 2026", { x: 0.6, y: 4.75, w: 8.8, h: 0.3, fontSize: 14, color: "CFE3E8" });
  s.addNotes("0:00 to 1:00, BD. One sentence: we built one small pipeline for a Python service (TwinTrack) and ran it with two CI/CD tools, GitHub Actions (hosted) and Jenkins (on our AWS server), on the same commit, so the comparison is of the tools. Then go to the live issue.");
}

// 2. What we built
{
  const s = pres.addSlide({ masterName: "CONTENT" });
  s.addText("What we built", { placeholder: "title" });
  stat(s, 0.5, 1.15, 3.6, "2 tools", "GitHub Actions and Jenkins on one repository");
  stat(s, 0.5, 2.35, 3.6, "8 stages", "the same names and scripts in both tools");
  stat(s, 0.5, 3.55, 3.6, "1.0.13", "the same version in both tools for commit 1431038");
  // diagram
  const bx = (x, y, w, h, t, fill, fc) => { s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.08, fill: { color: fill }, line: { color: fill } }); T(s, t, { x, y, w, h, fontSize: 14, bold: true, color: fc || COL.white, align: "center", valign: "middle" }); };
  bx(5.4, 1.1, 3.2, 0.55, "Push to main (GitHub)", COL.charcoal);
  bx(4.3, 2.2, 2.2, 0.75, "GitHub Actions, hosted runner", COL.blue);
  bx(6.9, 2.2, 2.6, 0.75, "Jenkins on our AWS server, started by a webhook", COL.teal);
  bx(5.1, 3.5, 3.8, 0.55, "twintrack-1.0.n.zip + Docker image", COL.amber, COL.charcoal);
  bx(6.9, 4.45, 2.6, 0.6, "Prometheus + Grafana show the server's load", COL.grey, COL.charcoal);
  const ln = (x1, y1, x2, y2, dash) => s.addShape(pres.shapes.LINE, { x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x2 - x1) || 0.001, h: Math.abs(y2 - y1) || 0.001, flipH: x2 < x1, line: { color: COL.muted, width: 1.5, endArrowType: "triangle", dashType: dash ? "dash" : "solid" } });
  ln(6.4, 1.65, 5.4, 2.2); ln(7.6, 1.65, 8.2, 2.2); ln(5.4, 2.95, 6.3, 3.5); ln(8.2, 2.95, 7.7, 3.5);
  s.addShape(pres.shapes.LINE, { x: 9.3, y: 2.95, w: 0.001, h: 1.5, line: { color: COL.muted, width: 1.5, endArrowType: "triangle", dashType: "dash" } });
  s.addNotes("1:00 to 2:00, BD. The pipeline logic lives in four repository scripts (version, tests, reverse documentation, package). Each tool only calls them in the same order, so one commit gives the same version, the same 16 tests and the same ZIP file list in both tools. Jenkins runs on our AWS server, which also runs Prometheus and Grafana; that is how we show the load.");
}

// 3. Issue and commit
{
  const s = pres.addSlide({ masterName: "CONTENT" });
  s.addText("Steps 1 and 2: the issue and the commit", { placeholder: "title" });
  card(s, 0.5, 1.1, 4.35, 3.95);
  T(s, "Issue tracking (GitHub issue #7)", { x: 0.7, y: 1.2, w: 4.0, h: 0.4, fontSize: 16, bold: true, color: COL.blue });
  T(s, "“The task summary should show how many high-priority tasks are still open”", { x: 0.7, y: 1.6, w: 4.0, h: 0.8, fontSize: 14, italic: true });
  T(s, "Comment posted live:", { x: 0.7, y: 2.45, w: 4.0, h: 0.3, fontSize: 14, bold: true });
  T(s, "Starting this now: adding open_high to the summary and the API, a unit test, and one line in the architecture document. The pipeline will build, test and package it as the next version.", { x: 0.7, y: 2.75, w: 4.0, h: 1.4, fontSize: 14 });
  T(s, "[screenshot of the comment on #7: taken live on demo day]", { x: 0.7, y: 4.4, w: 4.0, h: 0.5, fontSize: 12, color: COL.muted, italic: true });
  card(s, 5.15, 1.1, 4.35, 3.95);
  T(s, "Source change", { x: 5.35, y: 1.2, w: 4.0, h: 0.4, fontSize: 16, bold: true, color: COL.blue });
  T(s, bullets(["board.py: one line in summary()", "test_board.py: one unit test", "architecture.tex: one sentence"]), { x: 5.35, y: 1.65, w: 4.0, h: 1.2, fontSize: 14 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 5.35, y: 2.95, w: 3.95, h: 0.95, rectRadius: 0.06, fill: { color: COL.charcoal }, line: { color: COL.charcoal } });
  T(s, "Show open high-priority tasks in the summary (closes #7)", { x: 5.45, y: 3.0, w: 3.75, h: 0.85, fontFace: "Courier New", fontSize: 14, color: COL.amber, valign: "middle" });
  T(s, "Then: git push to main", { x: 5.35, y: 4.1, w: 4.0, h: 0.4, fontSize: 14, bold: true });
  s.addNotes("1:00 to 5:00, SD, live. Open the existing issue, paste the prepared comment (sd-work/T2-demo-issue-and-commit.md), make the three edits, commit with the message above and push to main. If the push is refused because the clone is stale: git pull --rebase, push again; never force-push.");
}

// 4. One push starts both tools
{
  const s = pres.addSlide({ masterName: "CONTENT" });
  s.addText("Step 3: one push starts both tools", { placeholder: "title" });
  const h1 = picAt(s, path.join(__dirname, "deck-crops", "584-crop.png"), 0.5, 1.1, 4.4, 490, 163, "Jenkins build 8, version 1.0.12: started by GitHub push, took 18 s (cropped from evidence 584)");
  T(s, "Jenkins (evidence 584): “Started by GitHub push”, 5 to 10 s after the push; build #8 took 18 s", { x: 0.5, y: 1.2 + h1, w: 4.4, h: 0.8, fontSize: 14 });
  const h2 = picAt(s, path.join(__dirname, "deck-crops", "585-crop.png"), 5.6, 1.1, 3.4, 338, 138, "GitHub Actions run 16: triggered via push of 101cd06, Success, 1m 52s (cropped from evidence 585)");
  T(s, "GitHub Actions (evidence 585): the same commit 101cd06, version 1.0.12; run #16: “Success, 1m 52s”", { x: 5.1, y: 1.2 + 1.45, w: 4.4, h: 0.8, fontSize: 14 });
  card(s, 0.5, 4.15, 9.0, 0.85);
  T(s, [{ text: "Automatic: ", options: { bold: true } }, { text: "GitHub sends a signed webhook (push events only).   " }, { text: "Manual path: ", options: { bold: true } }, { text: "Build Now in Jenkins, Run workflow in Actions." }], { x: 0.7, y: 4.2, w: 8.6, h: 0.75, valign: "middle" });
  s.addNotes("5:00 to 6:00, BD and SD. Show both tools starting from the same push. If Jenkins did not start, press Build Now (same pipeline) and show the webhook's last green delivery (evidence 574); if Actions did not start, Run workflow.");
}

// 5. Stages and tests
{
  const s = pres.addSlide({ masterName: "CONTENT" });
  s.addText("Steps 4 and 5: the stages and the tests", { placeholder: "title" });
  const hs = pic(s, "521-jenkins-build11-stages-build-agent-2-1.0.13-sd-2026-12-12.png", 0.5, 1.05, 4.1, 778, 530, "Jenkins build 11, version 1.0.13: all eight stages passed on build-agent-2");
  T(s, "Jenkins build #11 (1.0.13): eight stages on build-agent-2, 19 s (evidence 521)", { x: 0.5, y: 1.1 + hs, w: 4.1, h: 0.5, fontSize: 12, color: COL.muted });
  T(s, "16 of 16", { x: 4.9, y: 1.05, w: 4.6, h: 0.75, fontFace: "Cambria", fontSize: 44, bold: true, color: COL.teal });
  T(s, "tests passed in every run on main, in both tools", { x: 4.9, y: 1.8, w: 4.6, h: 0.4, fontSize: 16 });
  T(s, bullets(["Jenkins: one box per stage, live", "Actions: the step list and a test table on the run page", "Compile LaTeX, Build and Package are visible stages", "A failing test stops the run: no Package step (branch sd/t4-failing-test)"]), { x: 4.9, y: 2.4, w: 4.6, h: 2.6, fontSize: 14 });
  s.addNotes("6:00 to 9:30, BD for Jenkins, SD for Actions. Walk the stages: Checkout, Version, Build, Test, Reverse documentation, Compile LaTeX, Package, Archive. Point at the test line (PASS, 17 run after the demo change) and the version in the build name. If Actions is slow (minutes on a busy day, or a hung package mirror), finish on Jenkins, show Actions run 16 as the same result, and return to the live run in Q/A. Failing case for Q/A: branch sd/t4-failing-test (Actions run 7): Test = FAIL, later stages skipped.");
}

// 6. Versioned artifact
{
  const s = pres.addSlide({ masterName: "CONTENT" });
  s.addText("Step 6: a versioned artifact", { placeholder: "title" });
  const hd = (t) => ({ text: t, options: { bold: true, color: COL.white, fill: { color: COL.blue } } });
  const rows = [[hd("Version"), hd("Commit"), hd("Jenkins build"), hd("Actions run")],
    ["1.0.7", "9beac87", "#1 to #3", "#8"], ["1.0.8", "7a84e3f", "#4 and #5", "#9"], ["1.0.9", "2e40906", "#6", "#11"], ["1.0.10", "1e7ac6d", "#7", "#13"], ["1.0.12*", "101cd06", "#8 to #10", "#16"], ["1.0.13", "1431038", "#11", "#18"]];
  s.addTable(rows, { x: 0.5, y: 1.1, w: 4.9, colW: [1.0, 1.2, 1.4, 1.3], fontFace: "Calibri", fontSize: 14, color: COL.ink, border: { type: "solid", color: "C9D3D8", pt: 0.75 }, rowH: 0.36, valign: "middle" });
  T(s, "Every commit on main gets a new number, and both tools agree on it.", { x: 0.5, y: 3.75, w: 4.9, h: 0.5, fontSize: 14, italic: true });
  T(s, "* No 1.0.11: pull request #5 added two commits (11 and 12) in one push, and both tools build the newest commit of a push.", { x: 0.5, y: 4.3, w: 4.9, h: 0.7, fontSize: 12, color: COL.muted });
  card(s, 5.7, 1.1, 3.8, 1.75);
  T(s, "major.minor.changelist", { x: 5.85, y: 1.18, w: 3.5, h: 0.4, fontFace: "Courier New", fontSize: 15, bold: true, color: COL.blue });
  T(s, "major.minor is the file VERSION (1.0); the changelist is the number of commits in the history.", { x: 5.85, y: 1.6, w: 3.5, h: 1.2 });
  card(s, 5.7, 3.05, 3.8, 1.95);
  T(s, "twintrack-1.0.13.zip", { x: 5.85, y: 3.13, w: 3.5, h: 0.4, fontFace: "Courier New", fontSize: 15, bold: true, color: COL.blue });
  T(s, "Source, PDF, diagrams, test report and SHA256SUMS; the image twintrack:1.0.13, whose health check must report 1.0.13.", { x: 5.85, y: 3.55, w: 3.5, h: 1.4 });
  s.addNotes("9:30 on, SD. Show the version in the run summary and in the Jenkins build name, then the ZIP and the image tag. The demo push becomes version 1.0.(commit count + 1): check git rev-list --count HEAD before the demo. Rebase and merge keeps main linear, so the count is the same in both tools; a merge commit would add one, a squash would lower it.");
}

// 7. Cloud execution
{
  const s = pres.addSlide({ masterName: "CONTENT" });
  s.addText("Cloud execution: the load of a build", { placeholder: "title" });
  const h = pic(s, "602-grafana-dashboard-builds-9-10-network-moves-bd-2026-12-07.png", 0.5, 1.05, 6.0, 1612, 855, "Grafana build-load dashboard during builds 9 and 10");
  T(s, "Our AWS server, last 5 minutes: builds #9 and #10, 12:35 AM, December 7", { x: 0.5, y: 1.1 + h, w: 6.0, h: 0.5, fontSize: 12, color: COL.muted });
  stat(s, 6.85, 1.0, 2.7, "55 to 60 %", "user CPU while two builds ran");
  stat(s, 6.85, 2.05, 2.7, "5 MB/s", "disk writes at the peak");
  stat(s, 6.85, 3.1, 2.7, "19 kB/s", "network out (12 kB/s in)");
  stat(s, 6.85, 4.15, 2.7, "5 s", "Prometheus scrape interval");
  s.addNotes("9:30 to 11:30, BD, live. Open Grafana (dashboard TwinTrack build load), set Last 5 minutes and refresh 5 s, press Build Now once or twice and point at the CPU, disk and network peaks. Say aloud: this panel shows Jenkins' server only; GitHub Actions runs on GitHub's machines, so its load is not here. The scrape interval was cut from 30 s to 5 s because a build takes only about 19 s (median of builds #4 to #10). If the peak is small, press Build Now again. Optional: docker stats beside it. Fallback: evidence 578 and 602.");
}

// 8 and 9. SWOT grids
const swot = (title, q, notes) => {
  const s = pres.addSlide({ masterName: "CONTENT" });
  s.addText(title, { placeholder: "title" });
  const pos = [[0.5, 1.05, "Strengths", COL.teal], [5.05, 1.05, "Weaknesses", COL.amber], [0.5, 3.1, "Opportunities", COL.blue], [5.05, 3.1, "Threats", COL.charcoal]];
  pos.forEach(([x, y, name, c], i) => {
    card(s, x, y, 4.45, 1.95);
    T(s, name, { x: x + 0.15, y: y + 0.08, w: 4.1, h: 0.35, fontSize: 16, bold: true, color: c });
    T(s, bullets(q[i]), { x: x + 0.15, y: y + 0.45, w: 4.15, h: 1.45, fontSize: 14, paraSpaceAfter: 3 });
  });
  s.addNotes(notes);
};
swot("Step 7: SWOT of GitHub Actions", [
  ["No setup: it ran at the first push", "Billed $0 (public repository)", "GitHub patches the runners"],
  ["1 min 6 s to 1 min 56 s per run (3 min 23 s on a slow day)", "About 82 s of a run installs tools", "Its load is not visible in our Grafana"],
  ["A prepared image or a cache could cut the installs", "8-minute step timeout on the installs (added, PR #4)"],
  ["A package mirror hung: 18 min 35 s, then cancelled at the 20-min limit", "GitHub once took 9 min 24 s to start a run"]],
  "13:00 to 13:45, SD. One strength, one weakness, one threat, each with its number (evidence 506, 507, 509, 510, 511). Full chart: the manual, Modified SWOT: GitHub Actions.");
swot("Step 7: SWOT of Jenkins", [
  ["Builds take about 19 s (median of #4 to #10; 17 to 50 s): the tools are in the agent image", "Starts 5 to 10 s after the push", "The build's load is visible in Grafana"],
  ["Setup took 4 h 01 min", "Nine problems met and fixed by us", "142 lines of Jenkinsfile plus 415 of server files"],
  ["Build pull requests too (multibranch)", "Throw-away agents, alerts in Grafana (not tried)"],
  ["Exposed to the internet from the first minute", "Grafana ran on its default password for about 2 days, Dec 1 to 3 (found, fixed)", "Updates and the Docker socket are our risk"]],
  "13:45 to 14:30, BD. Strength: builds of about 19 s (median of #4 to #10; #5 took 50 s, the first three 41 s to 1 min 19 s, evidence 603) and the load view. Weakness: 4 h 01 min setup and the nine problems (evidence 559, manual section 12). Threat: Grafana's default password for about 2 days (Dec 1 to Dec 3) because the mounted secret file was unreadable to it; the address rule in Caddy contained it and Grafana's log showed no login from any other address (evidence 576). Full chart: the manual, Modified SWOT: Jenkins.");

// 10. Configuration files (after the SWOT slides, step 8 after step 7)
{
  const s = pres.addSlide({ masterName: "CONTENT" });
  s.addText("Step 8: the configuration files", { placeholder: "title" });
  const f = (t) => ({ text: t, options: { fontFace: "Courier New", fontSize: 13, color: COL.blue, bold: true } });
  const rows = [
    [f(".github/workflows/pipeline.yml"), "GitHub Actions: one job, eight steps, read-only token"],
    [f("Jenkinsfile"), "Jenkins: the same stages, agent label build, webhook trigger"],
    [f("Dockerfile"), "The service image, with a health check"],
    [f("scripts/*.sh, run_tests.py"), "The real work: version, tests, diagrams, package"],
    [f("deploy/docker-compose.yml"), "The six services on the server"],
    [f("deploy/Caddyfile"), "HTTPS; team-only access; the public webhook path"],
    [f("deploy/prometheus/prometheus.yml"), "Scrapes the server every 5 s"],
    [f("deploy/grafana/provisioning/"), "The data source and the dashboard, from files"]];
  s.addTable(rows, { x: 0.5, y: 1.1, w: 9.0, colW: [3.8, 5.2], fontFace: "Calibri", fontSize: 14, color: COL.ink, rowH: 0.47, valign: "middle", fill: { color: COL.white }, border: { type: "solid", color: "D5DEE2", pt: 0.75 } });
  s.addNotes("14:30 to 17:00, BD and SD, live. Open each file in the repository and say one sentence. If time is short, show only the first three and say where the rest are listed (deploy/README.md and section 11 of the manual chapter). The two pipeline files define the stages, the scripts do the work, the deploy files build the server that Jenkins and the load view run on.");
}

// 11. Comparison
{
  const s = pres.addSlide({ masterName: "CONTENT" });
  s.addText("The two tools, measured on the same commits", { placeholder: "title" });
  const hd = (t) => ({ text: t, options: { bold: true, color: COL.white, fill: { color: COL.blue } } });
  const b = (t) => ({ text: t, options: { bold: true } });
  const rows = [[hd("Measure"), hd("GitHub Actions"), hd("Jenkins")],
    [b("Setup"), "none", "4 h 01 min"],
    [b("Start after a push"), "a few seconds to 2 min 51 s; once 9 min 24 s", "5 to 10 s"],
    [b("Run time"), "1 min 6 s to 1 min 56 s", "median 19 s (17 to 50 s, builds #4 to #10)"],
    [b("Cost"), "billed $0 (public repository)", "about $1.20 a day, paid by credits"],
    [b("Upkeep"), "GitHub's job", "ours: nine problems fixed"],
    [b("Result"), "1.0.7 to 1.0.13, 16 tests", "the same versions, the same tests"]];
  s.addTable(rows, { x: 0.5, y: 1.05, w: 9.0, colW: [2.2, 3.4, 3.4], fontFace: "Calibri", fontSize: 14, color: COL.ink, rowH: 0.42, valign: "middle", border: { type: "solid", color: "D5DEE2", pt: 0.75 } });
  T(s, "Jenkins is faster per build because its agent image already holds the tools: a design choice, not a property of the tool.", { x: 0.5, y: 4.25, w: 9.0, h: 0.6, fontSize: 14, italic: true, color: COL.blue });
  s.addNotes("17:00 to 17:30, both. The comparison table of the manual chapter. Message: Actions needs no setup or upkeep and costs nothing at our size; Jenkins needs a server but is faster and shows the load; one set of scripts made the second tool cheap to add.");
}

// 12. Reverse documentation
{
  const s = pres.addSlide({ masterName: "CONTENT" });
  s.addText("Bonus: architecture diagrams from the source", { placeholder: "title" });
  const h = pic(s, "504-pyreverse-class-diagram-f3f9a7c-sd-2026-11-30.png", 0.5, 1.15, 6.4, 1282, 411, "pyreverse class diagram of commit f3f9a7c");
  pic(s, "505-pyreverse-package-diagram-f3f9a7c-sd-2026-11-30.png", 7.25, 1.15, 2.25, 356, 347, "pyreverse package diagram of commit f3f9a7c");
  T(s, "Class and package diagrams of commit f3f9a7c (version 1.0.5)", { x: 0.5, y: 1.2 + h, w: 9.0, h: 0.35, fontSize: 12, color: COL.muted });
  card(s, 0.5, 3.75, 9.0, 1.2);
  T(s, "pyreverse (Pylint) and Graphviz draw them from src/ in every run; nobody edits them. They are inside the ZIP and the PDF.", { x: 0.7, y: 3.8, w: 8.6, h: 1.1, fontSize: 16, valign: "middle" });
  s.addNotes("11:30 to 13:00, SD, live. Open the ZIP of the new build and show diagrams/classes_twintrack.png and the PDF; the diagrams are regenerated from the source on every run. Fallback: the diagrams of an earlier build (evidence 504, 505).");
}

// 13. What went wrong
{
  const s = pres.addSlide({ masterName: "CONTENT" });
  s.addText("What went wrong, and how we fixed it", { placeholder: "title" });
  const rows = [
    ["A package mirror hung for 18 min 35 s", "An 8-minute timeout on the install steps; output kept in the log"],
    ["The Network panel read the container's interface, not the server's", "Node Exporter on the host network; the panel now moves with a build"],
    ["Grafana ran on its default password for about 2 days (Dec 1 to 3)", "Unreadable secret file fixed; password reset; no outside login in the log"],
    ["The agent's secret showed in a process listing", "New node and secret; the old node deleted"]];
  rows.forEach(([p, f], i) => {
    const y = 1.05 + i * 1.0;
    s.addShape(pres.shapes.OVAL, { x: 0.5, y: y + 0.17, w: 0.5, h: 0.5, fill: { color: COL.amber }, line: { color: COL.amber } });
    T(s, String(i + 1), { x: 0.5, y: y + 0.17, w: 0.5, h: 0.5, fontFace: "Cambria", fontSize: 18, bold: true, color: COL.charcoal, align: "center", valign: "middle", margin: 0 });
    T(s, p, { x: 1.2, y, w: 3.9, h: 0.85, fontSize: 14, bold: true, valign: "middle" });
    card(s, 5.3, y + 0.05, 4.2, 0.78);
    T(s, f, { x: 5.45, y: y + 0.05, w: 3.95, h: 0.78, fontSize: 14, valign: "middle" });
  });
  s.addNotes("Q/A material, both. Each problem was found by checking, fixed and recorded in the chapter (section 12). The first was found in Actions run 10 (evidence 510, 511); the others on our own server (evidence 576, 586, 579).");
}

// 14. Questions
{
  const s = pres.addSlide({ masterName: "DARK" });
  s.addText("Questions", { placeholder: "title" });
  T(s, "One pipeline, two tools, the same version on every commit", { x: 0.6, y: 2.15, w: 8.8, h: 0.45, fontSize: 20, color: "CFE3E8" });
  T(s, "github.com/brahmi9811/ssw590-g1-devops-pipeline", { x: 0.6, y: 3.3, w: 8.8, h: 0.35, fontFace: "Courier New", fontSize: 14, color: COL.amber });
  T(s, "Manual chapter: Configuring and Running the DevOps Pipeline", { x: 0.6, y: 3.7, w: 8.8, h: 0.35, fontSize: 14, color: "CFE3E8" });
  s.addNotes("17:30 to 20:00, both. Q/A. Topics: why two tools on one pipeline; how the version is computed and why Rebase and merge keeps it equal; why Jenkins builds only main; the webhook's shared secret; cost (about $1.20 a day, covered by credits); the failing-test branch; what we did not do (Terraform, blue/green, registry, security scans).");
}

pres.writeFile({ fileName: OUT }).then((f) => console.log("wrote", f));
