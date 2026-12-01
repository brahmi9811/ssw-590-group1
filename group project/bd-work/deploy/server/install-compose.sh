#!/bin/bash
# T13 step 3a: install the Docker Compose plugin on the project server (Amazon Linux 2023 ships Docker and buildx, not Compose).
# Run by BD on the server:  sudo bash ~/project/deploy/server/install-compose.sh
# The binary is checked against the SHA-256 published with the release before it is installed.
set -euo pipefail
VERSION=v5.7.2     # released Nov 17, 2026
SHA256=e14235d9c622c5bd57eb8adeed4a0f7308c7f3862e6812dd843f6fe27f1307cc
DIR=/usr/local/lib/docker/cli-plugins
mkdir -p "$DIR"
curl -fsSL -o /tmp/docker-compose "https://github.com/docker/compose/releases/download/${VERSION}/docker-compose-linux-x86_64"
echo "${SHA256}  /tmp/docker-compose" | sha256sum -c -
install -m 0755 /tmp/docker-compose "$DIR/docker-compose"
rm -f /tmp/docker-compose
docker compose version
