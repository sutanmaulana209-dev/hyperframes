#!/usr/bin/env bash
set -Eeuo pipefail

# Resolve the repository from this script, not from the Codespaces working directory.
SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd -- "$SCRIPT_DIR/.." && pwd)"
cd "$REPO_ROOT"

PORT="${AI_OFFICE_PORT:-8787}"
HEALTH_URL="http://127.0.0.1:${PORT}/health"
LOG_DIR="$REPO_ROOT/ai-office/logs"
LOG_FILE="$LOG_DIR/server.log"
PID_FILE="$LOG_DIR/server.pid"

mkdir -p "$LOG_DIR"

if ! command -v node >/dev/null 2>&1; then
  echo "ERROR: Node.js tidak ditemukan. Codespace perlu memakai image Node.js."
  exit 1
fi

# Reuse a healthy server if one is already running.
if curl --connect-timeout 2 --max-time 4 --silent --fail "$HEALTH_URL" >/dev/null 2>&1; then
  echo "Kantor AI server sudah aktif di port $PORT."
  exit 0
fi

# Remove stale PID files; never kill an unrelated process.
if [[ -f "$PID_FILE" ]]; then
  old_pid="$(cat "$PID_FILE" 2>/dev/null || true)"
  if [[ "$old_pid" =~ ^[0-9]+$ ]] && ! kill -0 "$old_pid" 2>/dev/null; then
    rm -f "$PID_FILE"
  fi
fi

echo "Menyalakan server Kantor AI pada port $PORT..."
nohup env AI_OFFICE_PORT="$PORT" node "$REPO_ROOT/ai-office/server.mjs" >>"$LOG_FILE" 2>&1 < /dev/null &
server_pid=$!
echo "$server_pid" > "$PID_FILE"

# Wait up to 15 seconds and report useful logs if startup fails.
for attempt in {1..15}; do
  if curl --connect-timeout 1 --max-time 2 --silent --fail "$HEALTH_URL" >/dev/null 2>&1; then
    echo "BERHASIL: Kantor AI server aktif di port $PORT (PID $server_pid)."
    exit 0
  fi
  if ! kill -0 "$server_pid" 2>/dev/null; then
    echo "ERROR: Server berhenti saat startup. Log terakhir:"
    tail -n 60 "$LOG_FILE" || true
    exit 1
  fi
  sleep 1
done

echo "ERROR: Server belum merespons setelah 15 detik. Log terakhir:"
tail -n 60 "$LOG_FILE" || true
exit 1
