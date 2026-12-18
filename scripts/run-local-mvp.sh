#!/usr/bin/env bash
set -Eeuo pipefail

FRONTEND_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
WORKSPACE_DIR="$(dirname "$FRONTEND_DIR")"
API_DIR="$WORKSPACE_DIR/AlQFILA"
DEFAULT_GATE_DIR="$WORKSPACE_DIR/qafila-systems-architecture/qafila"
GATE_DIR="${QAFILA_GATE_ROOT:-$DEFAULT_GATE_DIR}"
PYTHON_BIN="${PYTHON:-python3}"
API_PORT="${QAFILA_API_PORT:-8000}"
WEB_PORT="${QAFILA_WEB_PORT:-3000}"
QAFILA_API_URL="${QAFILA_API_URL:-http://127.0.0.1:$API_PORT}"

for required in "$API_DIR/app/main.py" "$GATE_DIR/qafila_gate/checker.py" "$GATE_DIR/policy/governance-policy.v1.json"; do
  if [[ ! -f "$required" ]]; then
    echo "Missing MVP source: $required" >&2
    echo "Expected the three repositories as sibling folders under $WORKSPACE_DIR." >&2
    exit 1
  fi
done

if [[ ! -d "$FRONTEND_DIR/node_modules" ]]; then
  echo "Frontend dependencies are missing. Run npm ci in $FRONTEND_DIR first." >&2
  exit 1
fi

if ! "$PYTHON_BIN" -c 'import fastapi, uvicorn' >/dev/null 2>&1; then
  echo "FastAPI or Uvicorn is unavailable. Install AlQFILA requirements in the selected Python environment first." >&2
  exit 1
fi

if ! "$PYTHON_BIN" - "$API_PORT" <<'PY'
import socket
import sys

with socket.socket() as probe:
    probe.settimeout(0.3)
    in_use = probe.connect_ex(("127.0.0.1", int(sys.argv[1]))) == 0
raise SystemExit(1 if in_use else 0)
PY
then
  echo "API port $API_PORT is already accepting connections; choose another QAFILA_API_PORT." >&2
  exit 1
fi

export QAFILA_GATE_ROOT="$GATE_DIR"
export PYTHONPATH="$GATE_DIR:$API_DIR${PYTHONPATH:+:$PYTHONPATH}"
export QAFILA_API_URL
export QAFILA_LOCAL_MVP=1

cleanup() {
  if [[ -n "${API_PID:-}" ]]; then
    kill "$API_PID" 2>/dev/null || true
    wait "$API_PID" 2>/dev/null || true
  fi
}
trap cleanup EXIT INT TERM

(
  cd "$API_DIR"
  "$PYTHON_BIN" -m uvicorn app.main:app --host 127.0.0.1 --port "$API_PORT"
) &
API_PID=$!

ready=0
for _ in $(seq 1 30); do
  if curl --silent --fail "http://127.0.0.1:$API_PORT/health" >/dev/null; then
    ready=1
    break
  fi
  sleep 1
done
if [[ "$ready" != 1 ]]; then
  echo "AlQFILA API did not become ready on port $API_PORT." >&2
  exit 1
fi

printf '\nLocal MVP is ready:\n  UI:  http://127.0.0.1:%s\n  API: %s\n  API docs: %s/docs\n\nPress Ctrl-C to stop both processes.\n' "$WEB_PORT" "$QAFILA_API_URL" "$QAFILA_API_URL"
cd "$FRONTEND_DIR"
npm run dev -- --host 127.0.0.1 --port "$WEB_PORT" --strictPort
