# Assignment 9 evidence (SD 250-279, BD 280-309)

| # | File | What it shows | Row | Time (New York) |
|---|---|---|---|---|
| 280 | 280-server-baseline-before-zammad-bd-2026-11-17.txt | Read-only baseline before Zammad: t3.medium, 1.8 GB RAM available, disk 3.5 GB free (83 %), vm.max_map_count 65530, Docker 25.0.14, Compose v5.6.0, containers and memory, networks, published ports; the capacity gap for gate G1. | 1, 6 | 2026-11-17 23:06 |
| 281 | 281-g1-resize-after-bd-2026-11-28.txt | Gate G1 done: Elastic IP confirmed, disk 20 to 60 GB (gp3), t3.medium to t3.xlarge (4 vCPU, 15.8 GB, 14.3 GB available, 43 GB free); all 11 containers back up, five public sites 200; approximate cost. | 1, 6 | 2026-11-28 19:30 |
| 282 | 282-g2-dns-g3-max-map-count-bd-2026-11-28.txt | G2: `support.ssw590-g1.tech` resolves to 52.73.254.36 (Google DNS and local); G3: `vm.max_map_count` 65530 to 262144 via `/etc/sysctl.d/99-zammad.conf` (persistent). | 1, 2 | 2026-11-28 19:45 |
| 283 | 283-g7-security-group-review-bd-2026-11-28.txt | G7: security group `sg-0415c75429368eb85` admits only 80 and 443 from anywhere and SSH from two team /32 addresses (redacted); no IPv6 on the instance; no new rule for Zammad. | 2 | 2026-11-28 20:00 |
