# Assignment 9: BD runbook (rows 2 and 5), prepared Nov 28, 2026

Prepared by the AI assistant from a read-only look at the server. Each command is run by BD on the server unless the step says "assistant (read-only)". Nothing here contains a secret.

Server facts it relies on (read Nov 28):
- Caddy's file is `~/gitea/Caddyfile`, bind-mounted as a **single file** to `/etc/caddy/Caddyfile`. Appending with `>>` keeps the same file (inode), so the container sees the change; an editor or `sed -i` would replace the file and the container would keep the old one until a restart.
- Prometheus' file is `~/monitoring/prometheus/prometheus.yml`, also a single-file bind mount. After `sed -i`, Prometheus needs a **restart**, not a reload (same as Assignment 8).
- The `https` job probes git, ci and app today; Zammad will be the fourth target.

## Step A: apply the Caddy route (row 2, gate G5), only after SD reports the stack healthy
1. Check that Caddy can reach Zammad's nginx on the shared network (assistant, read-only):
   `docker network inspect gitea_web --format '{{range .Containers}}{{.Name}} {{end}}'` must list `zammad-nginx` (or the name SD reports).
2. Backup and append (BD):
   ```bash
   cp ~/gitea/Caddyfile ~/gitea/Caddyfile.bak-$(date +%Y%m%d-%H%M)
   cat >> ~/gitea/Caddyfile <<'EOF'

   # Assignment 9: Zammad support desk (official stack, project dos-support); nginx joins gitea_web
   support.ssw590-g1.tech {
   	reverse_proxy zammad-nginx:8080
   }
   EOF
   ```
3. Validate, then reload gracefully (no restart, other sites stay up):
   ```bash
   docker exec caddy caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile
   docker exec caddy caddy reload --config /etc/caddy/Caddyfile --adapter caddyfile
   ```
   If validate fails: `cp` the backup back over `~/gitea/Caddyfile` with `cat backup > ~/gitea/Caddyfile` (keeps the inode) and stop.
4. Checks (assistant, from outside): certificate issuer and dates, `http://` redirects to `https://`, login page 200, all older sites still 200.

## Step B: external exposure tests (row 2, gate G7), after Step A
Assistant from BD's PC (IPv4 only; the instance has no IPv6, evidence 283): TCP connect to 52.73.254.36 on 8080, 5432, 9200, 6379, 11211 must time out or be refused; 80 and 443 open. On the server (BD or assistant, read-only): `docker compose -f ~/dos-support/docker-compose.yml config` shows no published `ports:`, and `ss -ltnp` shows only 22, 80, 443 on public addresses. Controls named in the chapter: the security group (no rule) and Compose (no published port).

## Step C: Prometheus target (row 5)
```bash
cd ~/monitoring
cp prometheus/prometheus.yml prometheus/prometheus.yml.bak-$(date +%Y%m%d-%H%M)
sed -i '/- https:\/\/app.ssw590-g1.tech\/health/a\          - https://support.ssw590-g1.tech/             # Assignment 9: Zammad support desk' prometheus/prometheus.yml
docker run --rm --entrypoint promtool -v "$PWD/prometheus/prometheus.yml:/p.yml:ro" prom/prometheus:v3.16.0 check config /p.yml
docker compose restart prometheus
```
Check (assistant): `probe_success{instance="https://support.ssw590-g1.tech/"}` is 1 after one or two scrapes (30 s).

## Step D: three Grafana panels (row 5), in the existing dashboard, exact titles
| Title | Query (Prometheus) | Settings |
|---|---|---|
| Zammad HTTPS reachable (0/1) | `probe_success{job="https", instance="https://support.ssw590-g1.tech/"}` | Stat or time series, min 0, max 1, thresholds red 0 / green 1 |
| Zammad probe duration (seconds) | `probe_duration_seconds{job="https", instance="https://support.ssw590-g1.tech/"}` | Time series, unit seconds |
| TLS certificate remaining lifetime (days) | `(probe_ssl_earliest_cert_expiry{job="https", instance="https://support.ssw590-g1.tech/"} - time()) / 86400` | Stat, unit "none", decimals 0, threshold red below 14 |
Save the dashboard, then export the JSON (Share, Export, "Export for sharing externally" off) to the `infra` repository through issue, branch and PR. The host panels (CPU, memory, disk) already exist and are reused for the before/after comparison.

## Step E: controlled outage (row 5), after the panels and SD's tickets exist
1. Note a ticket number SD created.
2. On the server (BD): `cd ~/dos-support && docker compose stop zammad-nginx` and note the time.
3. Wait at least 90 seconds (three scrapes); the assistant records `probe_success` 0 and the `up` of the blackbox job (still 1: the exporter is fine, the target is down).
4. `docker compose start zammad-nginx`, note the time; wait until `probe_success` is 1 again.
5. Log in and open the noted ticket: it and its conversation are still there.
6. Screenshot of the Grafana panel showing 1, 0, 1.
