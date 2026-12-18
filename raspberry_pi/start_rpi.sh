#!/usr/bin/env bash
set -euo pipefail

# Mold Vision AI - Raspberry Pi Unified Launcher
# Starts:
#   1) Python GPIO/I2C/PWM Hardware Daemon (127.0.0.1:5001)
#   2) Node.js Express + Vision AI Web Server (0.0.0.0:3000)

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"

cd "${PROJECT_ROOT}"

# Load .env if present
if [ -f "${PROJECT_ROOT}/.env" ]; then
  set -a
  # shellcheck disable=SC1091
  source "${PROJECT_ROOT}/.env"
  set +a
fi

if [ -z "${GEMINI_API_KEY:-}" ] || [ "${GEMINI_API_KEY:-}" = "MY_GEMINI_API_KEY" ]; then
  echo "[WARNING] GEMINI_API_KEY is not set in ${PROJECT_ROOT}/.env!"
  echo "          AI image analysis requires a valid GEMINI_API_KEY."
fi

PYTHON_BIN="${SCRIPT_DIR}/.venv/bin/python3"
if [ ! -x "${PYTHON_BIN}" ]; then
  PYTHON_BIN="$(command -v python3)"
fi

PI_PID=""
cleanup() {
  echo ""
  echo "[Launcher] Stopping Mold Vision AI & Raspberry Pi GPIO..."
  if [ -n "${PI_PID}" ] && kill -0 "${PI_PID}" 2>/dev/null; then
    kill -TERM "${PI_PID}" 2>/dev/null || true
    wait "${PI_PID}" 2>/dev/null || true
  fi
}
trap cleanup EXIT INT TERM

echo "[1/2] Starting Raspberry Pi Hardware Daemon (GPIO 4, 2/3, 17, 18, 24)..."
"${PYTHON_BIN}" "${SCRIPT_DIR}/pi_hardware.py" &
PI_PID=$!

# Brief wait so port 5001 is ready before web server starts
sleep 1.5

# Build if dist/server.cjs doesn't exist yet
if [ ! -f "${PROJECT_ROOT}/dist/server.cjs" ]; then
  echo "[Build] dist/server.cjs not found. Running npm run build..."
  npm run build
fi

LOCAL_IP="$(hostname -I | awk '{print $1}')"
echo "[2/2] Starting Web Server on port 3000..."
echo "      Local URL : http://localhost:3000"
if [ -n "${LOCAL_IP:-}" ]; then
  echo "      LAN URL   : http://${LOCAL_IP}:3000"
fi

NODE_ENV=production node "${PROJECT_ROOT}/dist/server.cjs"
