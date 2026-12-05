#!/usr/bin/env bash
set -euo pipefail

bash "$(dirname "$0")/install-deps.sh"

port="${PORT_INTERNAL:-3000}"
base="http://127.0.0.1:${port}"
log=/tmp/next.log

dev_ready() {
  curl -sf -o /dev/null "${base}/" 2>/dev/null
}

if dev_ready; then
  exit 0
fi

if pgrep -f '[n]ext dev' >/dev/null 2>&1; then
  echo "Processo Next existe mas a porta ${port} não responde — reiniciando." >&2
  pkill -f '[n]ext dev' 2>/dev/null || true
  sleep 1
fi

echo "=== $(date -Is) start-dev-server: npm run dev (porta ${port}) ===" >>"$log"
nohup npm run dev -- --hostname 0.0.0.0 --port "${port}" >>"$log" 2>&1 &

for _ in $(seq 1 90); do
  if dev_ready; then
    echo "Next OK em ${base}" >&2
    exit 0
  fi
  sleep 1
done

echo "Next não respondeu em 90s (porta ${port}). Veja ${log}" >&2
tail -40 "$log" >&2 || true
exit 1
