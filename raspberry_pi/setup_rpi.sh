#!/usr/bin/env bash
set -euo pipefail

# Mold Vision AI - Raspberry Pi OS (Debian/Bookworm/Bullseye) Setup Script
# Usage: chmod +x raspberry_pi/setup_rpi.sh && ./raspberry_pi/setup_rpi.sh

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"

echo "============================================================"
echo " MycoScan Vision AI - Raspberry Pi Environment Setup"
echo "============================================================"
echo " [Pin Map (BCM)]"
echo "  - DHT Sensor (S)    : GPIO 4"
echo "  - OLED I2C (SDA/SCL): GPIO 2 / GPIO 3"
echo "  - Relay IN1 (LED)   : GPIO 17"
echo "  - Fan Motor (PWM)   : GPIO 18"
echo "  - Buzzer (+)        : GPIO 24"
echo "============================================================"

echo "[1/6] Updating apt packages & installing system libraries..."
sudo apt-get update -y
sudo apt-get install -y \
  curl git build-essential \
  python3 python3-pip python3-venv python3-dev \
  python3-lgpio libgpiod2 i2c-tools \
  libjpeg-dev zlib1g-dev libfreetype6-dev

echo "[2/6] Enabling Raspberry Pi I2C interface (GPIO 2/3)..."
if command -v raspi-config >/dev/null 2>&1; then
  sudo raspi-config nonint do_i2c 0 || true
fi

# Ensure current user has GPIO / I2C / Camera permissions
CURRENT_USER="${SUDO_USER:-$USER}"
for grp in gpio i2c video dialout; do
  if getent group "$grp" >/dev/null 2>&1; then
    sudo usermod -aG "$grp" "$CURRENT_USER" || true
  fi
done

echo "[3/6] Checking Node.js (>= 20)..."
NEED_NODE=true
if command -v node >/dev/null 2>&1; then
  NODE_MAJOR="$(node -v | sed 's/v//' | cut -d. -f1)"
  if [ "${NODE_MAJOR:-0}" -ge 20 ]; then
    NEED_NODE=false
    echo " -> Detected Node.js $(node -v)"
  fi
fi

if [ "$NEED_NODE" = true ]; then
  echo " -> Installing Node.js 20 LTS via NodeSource..."
  curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
  sudo apt-get install -y nodejs
fi

echo "[4/6] Setting up Python virtual environment & GPIO/OLED libraries..."
python3 -m venv "${SCRIPT_DIR}/.venv" --system-site-packages
"${SCRIPT_DIR}/.venv/bin/pip" install --upgrade pip
"${SCRIPT_DIR}/.venv/bin/pip" install -r "${SCRIPT_DIR}/requirements.txt"

echo "[5/6] Installing Node.js packages & building production web app..."
cd "${PROJECT_ROOT}"
npm install
npm run build

echo "[6/6] Preparing .env configuration..."
if [ ! -f "${PROJECT_ROOT}/.env" ]; then
  cp "${PROJECT_ROOT}/.env.example" "${PROJECT_ROOT}/.env"
  echo " -> Created .env from .env.example. Please set GEMINI_API_KEY in ${PROJECT_ROOT}/.env"
fi

chmod +x "${SCRIPT_DIR}/start_rpi.sh"

echo ""
echo "Setup complete!"
echo "Next steps:"
echo "  1. Edit .env and set your GEMINI_API_KEY:"
echo "     nano ${PROJECT_ROOT}/.env"
echo "  2. Verify I2C OLED address (expected 3c):"
echo "     i2cdetect -y 1"
echo "  3. Start the full system:"
echo "     ./raspberry_pi/start_rpi.sh"
