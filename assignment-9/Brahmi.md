# Brahmi (BD): rows 2, 5, 6 = 50 points

## Scope
- **Row 2 (20) HTTPS and exposure.** DNS record for the support hostname; apply SD's Caddy block to the existing Caddy (backup, validate, graceful reload); trusted certificate that matches the hostname; HTTP redirects to HTTPS; `NGINX_SERVER_SCHEME=https` verified (login and CSRF work, no `-k`); security group unchanged (80 and 443 public, SSH limited); **external tests** that 8080, 5432, 9200, 6379 and 11211 are unreachable on the public address (IPv4 and, if enabled, IPv6), and which controls enforce it; resolved Compose config shows no published internal ports.
- **Row 5 (20) Monitoring and recovery.** Append the Zammad URL to the existing `https` job in Prometheus (`/probe`, `http_2xx`, relabeling unchanged), validate with `promtool`, restart Prometheus (single-file bind mount: restart, not reload); three new panels in the existing Grafana dashboard with the exact titles *Zammad HTTPS reachable (0/1)*, *Zammad probe duration (seconds)*, *TLS certificate remaining lifetime (days)*; reuse the Node Exporter panels to compare capacity before and after; **controlled outage**: `docker compose stop zammad-nginx` from the Zammad directory, at least two failed probes (so about 70 seconds or more at the 30-second scrape), start it again, ticket and conversation still there; distinguish exporter `up` from `probe_success`. Dashboard JSON exported into the `infra` repository.
- **Row 6 (10) Operational documentation.** The manual chapter *Support Desk (Zammad)*: deployment diagram (adapted from course Figure 7.1), numbered runbook, service inventory, storage and backup locations, start/recovery commands, links to non-secret files in Gitea, TA checklist; **Hosts table and Passwords hints-only table updated** (10-point deduction if stale); document-history entry that names the table changes; capacity and cost record; limitations without claiming untested things. SD's regions are cited, not rewritten.
- **Gate G1** capacity and cost decision with SD; **G2** DNS; **G5** applying the Caddy block; **G7** firewall.

## What the AI assistant does and does not do (BD's standing rules)
- It prepares drafts, reads the server (read-only) and records evidence; commits for this assignment need BD's explicit authorization (given per assignment).
- BD does or explicitly authorizes: instance resize, disk growth, DNS records, security group changes, `sudo` changes (`vm.max_map_count`), stopping or starting containers for the outage test, any password, token or key.

## Inputs from SD I need
- The stack up and healthy (`docker compose ps -a`) and the container name and port of the nginx service (expected `zammad-nginx:8080`).
- The Caddy block draft in `sd-work/` and the chosen hostname.
- Example ticket numbers (for the persistence check) and the TA account name and role (for the checklist).

## Baseline already taken (read-only, Nov 17, 2026 evening New York)
t3.medium, 2 vCPU, 3,835 MiB RAM (1,837 MiB available), swap 2,047 MiB (246 MiB used), disk 20 GB with 3.5 GB free (83 %), `vm.max_map_count` 65530, Docker 25.0.14, Compose v5.6.0, Caddy on `gitea_web`, no internal service ports published. Evidence 280.

## Checklist
- [x] G1 capacity and cost decided and recorded (t3.xlarge, disk 60 GB; evidence 281) · [x] G2 DNS `support.ssw590-g1.tech` (evidence 282) · [x] G7 SG reviewed (evidence 283)
- [x] Caddy block applied, certificate trusted, redirect, scheme https (row 2; evidence 284) · [x] external port tests, IPv4 (no IPv6 on the instance) (row 2; evidence 285)
- [x] Prometheus target added and promtool-checked (infra PR #12, evidence 286) · [x] three panels with exact titles (evidence 287) · [x] host panels reused (row 5)
- [x] controlled outage: probe 1, 0, 1, ticket kept (row 5; evidence 288-290; ran 1 h 49 min, stated in the chapter) · [x] dashboard JSON in infra repo (infra PR #13, merged Nov 30 12:07 AM)
- [x] manual regions (head, rows 2, 5, 6) · [x] diagram · [x] runbook · [x] Hosts table · [x] Passwords hints table (reviewed by SD) · [x] history entry 1.5 · [x] TA checklist (row 6) · [x] AI prompt log record
- [x] earlier services re-tested (evidence 291)
- [x] manual repo: issue #3, PR #4 (approved by SD on c3bbd69), merged; Gitea Actions run #25 (2f216a2), 311 pages, version 1.5; PDF in `assignment-9/IT-manual+build.25.2f216a2-grp1.pdf`
- [x] SD: 79004 closed, row 4 final (evidence 260) · [x] infra PR #11 fixed, approved and merged
- [x] uploaded to Canvas #9 by BD on Nov 30, 2026 (IT-manual+build.25.2f216a2-grp1.pdf; TA URL, username and password in the submission text only)
- [x] SD read the official PDF: "OK to upload" (Nov 30) · [x] TA password received privately from SD, used only in the Canvas text

## After submission
- Keep everything running until grading ends (Zammad, Gitea, Jenkins, Caddy, monitoring, staging and production). t3.xlarge costs about $4 per day.
- After grading: deactivate `ta.reviewer` (Manage > Users > Active off); then BD decides on resizing down or teardown (BD runs it herself) and records the cost.
