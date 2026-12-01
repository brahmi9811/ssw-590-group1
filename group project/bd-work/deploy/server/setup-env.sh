#!/bin/bash
# T13: prepare .env and the secrets on the project server. Run by BD as ec2-user in ~/project/deploy.
#   bash server/setup-env.sh base      .env from .env.example + DOCKER_GID + TEAM_IPS (from .team_ips, copied by push-deploy.ps1)
#   bash server/setup-env.sh grafana   asks for the Grafana admin password at a silent prompt -> secrets/grafana_admin_password
#   bash server/setup-env.sh agent     asks for the Jenkins node secret at a silent prompt -> .env, and enables the agent profile
# Secrets are read with `read -s` and written with the shell's builtin printf: never echoed, never in a process list or history.
# .env and secrets/ are mode 600 and gitignored.
set -euo pipefail
cd "$(dirname "$0")/.."
umask 077

set_key() {   # set_key KEY VALUE: replace or add one line in .env
  local tmp; tmp="$(mktemp .env.XXXX)"
  grep -v "^$1=" .env > "$tmp" || true
  printf '%s=%s\n' "$1" "$2" >> "$tmp"
  mv "$tmp" .env; chmod 600 .env
}

case "${1:-}" in
  base)
    [ -f .env ] || cp .env.example .env
    chmod 600 .env
    set_key DOCKER_GID "$(getent group docker | cut -d: -f3)"
    if [ -s .team_ips ]; then set_key TEAM_IPS "$(tr -s ' \n' ' ' < .team_ips | sed 's/ *$//')"; rm -f .team_ips; fi
    n="$(grep '^TEAM_IPS=' .env | cut -d= -f2- | wc -w)"
    echo ".env ready: DOCKER_GID=$(grep '^DOCKER_GID=' .env | cut -d= -f2), TEAM_IPS has $n address(es) (not printed)"
    [ "$n" -ge 1 ] || { echo "TEAM_IPS is empty: run push-deploy.ps1 again" >&2; exit 1; }
    ;;
  grafana)
    mkdir -p secrets; chmod 700 secrets
    read -r -s -p "Grafana admin password (not shown): " p1; echo
    read -r -s -p "Again: " p2; echo
    [ -n "$p1" ] && [ "$p1" = "$p2" ] || { echo "empty or not the same; nothing written" >&2; exit 1; }
    printf '%s' "$p1" > secrets/grafana_admin_password; chmod 600 secrets/grafana_admin_password
    unset p1 p2; echo "secrets/grafana_admin_password written (mode 600)"
    ;;
  agent)
    read -r -s -p "Jenkins node secret for build-agent (not shown): " s; echo
    [[ "$s" =~ ^[0-9a-f]{64}$ ]] || { echo "expected 64 hex characters; nothing written" >&2; exit 1; }
    set_key JENKINS_AGENT_SECRET "$s"; unset s
    set_key COMPOSE_PROFILES agent
    echo "agent secret stored in .env (mode 600); agent profile enabled"
    ;;
  *) echo "usage: $0 base|grafana|agent" >&2; exit 2 ;;
esac
