#!/usr/bin/env bash
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
if curl --silent --fail http://127.0.0.1:8787/health >/dev/null 2>&1; then
  echo "Kantor AI server sudah berjalan pada port 8787."
  exit 0
fi
mkdir -p ai-office/logs
nohup node ai-office/server.mjs > ai-office/logs/server.log 2>&1 < /dev/null &
echo "Kantor AI server dimulai di latar belakang. Log: ai-office/logs/server.log"
