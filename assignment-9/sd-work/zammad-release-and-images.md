# Zammad release used (recorded Nov 28, 2026, 7:44 PM New York; evidence 251)
- Repository: https://github.com/zammad/zammad-docker-compose, checked out in `~/dos-support` on the server
- `git switch --detach v17.6.0` -> commit `234c8b2a61bcb87a64bf15a2219ca4eed8cef385` (Nov 25, 2026, "Update to Zammad 7.3.0 (#650)"); newest tag at install time
- Compose project `dos-support`; `COMPOSE_FILE=docker-compose.yml:scenarios/add-external-network-to-nginx.yml`
- Images (fixed versions from the release, pulled digests):

| Image | Digest |
|---|---|
| ghcr.io/zammad/zammad:7.3.0-0001 (init, railsserver, scheduler, websocket, nginx, backup) | sha256:4208261ceecd31b70ba28ce03c5c7250af75ba8dd4f04d5ba4a3958087b3bd8d |
| elasticsearch:9.5.5 | sha256:8baa90f33c54cbe3c964401d8263c696e7ce2f2a74b12143d7e9e51d5e931168 |
| postgres:17.12-alpine | sha256:f9cf3e1f0066f0eb0c48707d864f0ac5941e9ff454a072077d97a4d278d07d73 |
| redis:8.12-alpine | sha256:5af80107c1eeecb484a2269b80a26d12bfa6521787da4663bd9f19f60a163483 |
| memcached:1.6.45-alpine | sha256:084fb554292d1447bc2c68b80c2331b98834514f56c866bc21a61be3c2ee376d |

- Restore guide of this release: README of the tag (https://github.com/zammad/zammad-docker-compose/blob/v17.6.0/README.md, section "Hardening an existing installation", backup -> stage in `/var/tmp/zammad/restore` -> start) and Zammad's "Backup & Restore (Docker)" page (https://docs.zammad.org/en/latest/appendix/backup-and-restore/docker-compose.html). No restore test (not required).
