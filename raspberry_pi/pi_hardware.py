#!/usr/bin/env python3
"""
Mold Vision AI - Raspberry Pi GPIO & Sensor Hardware Daemon
============================================================
Pin Configuration (BCM / Coding GPIO Numbers):
  - DHT22 / DHT11 (온습도 센서 S)       : GPIO 4
  - OLED Display SSD1306 (I2C1)        : GPIO 2 (SDA), GPIO 3 (SCL)
  - Relay Module IN1 (신호등 LED 연결)  : GPIO 17
  - Fan Motor PWM (환풍기 PWM 제어)     : GPIO 18
  - Buzzer (+) (경고 부저)              : GPIO 24

HTTP Local Bridge runs on 127.0.0.1:5001 (used by server.ts).
"""

import json
import os
import signal
import sys
import threading
import time
from datetime import datetime
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from typing import Any, Dict, List, Optional

# ---------------------------------------------------------------------------
# Pin Mapping (BCM GPIO)
# ---------------------------------------------------------------------------
PIN_DHT = int(os.environ.get("PIN_DHT", "4"))         # GPIO 4  (S)
PIN_OLED_SDA = 2                                       # GPIO 2  (I2C1 SDA)
PIN_OLED_SCL = 3                                       # GPIO 3  (I2C1 SCL)
PIN_RELAY = int(os.environ.get("PIN_RELAY", "17"))     # GPIO 17 (IN1)
PIN_FAN_PWM = int(os.environ.get("PIN_FAN_PWM", "18")) # GPIO 18 (PWM)
PIN_BUZZER = int(os.environ.get("PIN_BUZZER", "24"))   # GPIO 24 (+)

DHT_TYPE = os.environ.get("DHT_TYPE", "DHT22").upper()
RELAY_ACTIVE_HIGH = os.environ.get("RELAY_ACTIVE_HIGH", "true").lower() == "true"
OLED_ADDR = int(os.environ.get("OLED_I2C_ADDR", "0x3C"), 16)
PORT = int(os.environ.get("PI_HARDWARE_PORT", "5001"))

# ---------------------------------------------------------------------------
# Optional Hardware Imports (graceful fallback if a module isn't wired yet)
# ---------------------------------------------------------------------------
hardware_notes: List[str] = []

try:
    from gpiozero import Buzzer, OutputDevice, PWMOutputDevice
    GPIOZERO_AVAILABLE = True
except Exception as e:
    GPIOZERO_AVAILABLE = False
    hardware_notes.append(f"gpiozero unavailable: {e}")

try:
    import board
    import adafruit_dht
    DHT_AVAILABLE = True
except Exception as e:
    DHT_AVAILABLE = False
    hardware_notes.append(f"adafruit_dht unavailable: {e}")

try:
    from luma.core.interface.serial import i2c
    from luma.oled.device import ssd1306
    from PIL import Image, ImageDraw, ImageFont
    OLED_AVAILABLE = True
except Exception as e:
    OLED_AVAILABLE = False
    hardware_notes.append(f"luma.oled unavailable: {e}")


class PiHardwareController:
    def __init__(self) -> None:
        self.lock = threading.Lock()
        self.running = True

        # State
        self.temperature_c: Optional[float] = None
        self.humidity_pct: Optional[float] = None
        self.last_read_at: Optional[str] = None

        self.auto_mode: bool = True
        self.relay_on: bool = False
        self.fan_speed_pct: int = 0
        self.buzzer_muted: bool = False
        self.buzzer_beeping: bool = False

        self.last_verdict: str = "STANDBY"
        self.last_risk_score: int = 0
        self.last_is_mold: bool = False

        self.oled_lines: List[str] = [
            "MycoScan Vision AI",
            "DHT(4): Wait...",
            "Status: READY",
            "FAN:0%  RLY:OFF",
        ]

        # Hardware handles
        self.relay_dev = None
        self.fan_dev = None
        self.buzzer_dev = None
        self.dht_dev = None
        self.oled_dev = None
        self.oled_font = None

        self._init_gpio()
        self._init_dht()
        self._init_oled()

        # Start background threads
        self.sensor_thread = threading.Thread(target=self._sensor_loop, daemon=True)
        self.oled_thread = threading.Thread(target=self._oled_loop, daemon=True)
        self.sensor_thread.start()
        self.oled_thread.start()

    def _init_gpio(self) -> None:
        if not GPIOZERO_AVAILABLE:
            return
        try:
            self.relay_dev = OutputDevice(
                PIN_RELAY, active_high=RELAY_ACTIVE_HIGH, initial_value=False
            )
        except Exception as e:
            hardware_notes.append(f"Relay GPIO {PIN_RELAY} init failed: {e}")

        try:
            self.fan_dev = PWMOutputDevice(
                PIN_FAN_PWM, active_high=True, initial_value=0.0, frequency=1000
            )
        except Exception as e:
            hardware_notes.append(f"Fan PWM GPIO {PIN_FAN_PWM} init failed: {e}")

        try:
            self.buzzer_dev = Buzzer(PIN_BUZZER, active_high=True, initial_value=False)
        except Exception as e:
            hardware_notes.append(f"Buzzer GPIO {PIN_BUZZER} init failed: {e}")

    def _init_dht(self) -> None:
        if not DHT_AVAILABLE:
            return
        try:
            pin_attr = f"D{PIN_DHT}"
            board_pin = getattr(board, pin_attr, board.D4)
            if DHT_TYPE == "DHT11":
                self.dht_dev = adafruit_dht.DHT11(board_pin, use_pulseio=False)
            else:
                self.dht_dev = adafruit_dht.DHT22(board_pin, use_pulseio=False)
        except Exception as e:
            hardware_notes.append(f"DHT GPIO {PIN_DHT} init failed: {e}")

    def _init_oled(self) -> None:
        if not OLED_AVAILABLE:
            return
        for addr in (OLED_ADDR, 0x3D if OLED_ADDR != 0x3D else 0x3C):
            try:
                serial = i2c(port=1, address=addr)
                self.oled_dev = ssd1306(serial, width=128, height=64)
                self.oled_font = ImageFont.load_default()
                break
            except Exception as e:
                if addr == OLED_ADDR:
                    hardware_notes.append(f"OLED I2C 0x{addr:02X} retry: {e}")
        if self.oled_dev is None:
            hardware_notes.append("OLED SSD1306 not detected on I2C bus 1 (GPIO 2/3).")

    # -----------------------------------------------------------------------
    # Actuator Controls
    # -----------------------------------------------------------------------
    def _apply_actuators(self) -> None:
        if self.relay_dev is not None:
            try:
                if self.relay_on:
                    self.relay_dev.on()
                else:
                    self.relay_dev.off()
            except Exception as e:
                print(f"[GPIO 17 Relay Error] {e}", file=sys.stderr)

        if self.fan_dev is not None:
            try:
                clamped = max(0, min(100, int(self.fan_speed_pct)))
                self.fan_dev.value = clamped / 100.0
            except Exception as e:
                print(f"[GPIO 18 Fan PWM Error] {e}", file=sys.stderr)

    def _compute_auto_policy(self) -> None:
        """Automatically adjust Relay (Signal LED) and Fan PWM based on mold risk & humidity."""
        if not self.auto_mode:
            return

        hum = self.humidity_pct or 0.0
        risk = self.last_risk_score

        # Relay (GPIO 17): Signal Light turns ON when mold detected, risk >= 50, or high humidity >= 75%
        self.relay_on = self.last_is_mold or risk >= 50 or hum >= 75.0

        # Fan Motor (GPIO 18 PWM): scale speed based on health risk and humidity
        fan_from_risk = 0
        if risk >= 80:
            fan_from_risk = 100
        elif risk >= 60:
            fan_from_risk = 80
        elif risk >= 40:
            fan_from_risk = 55
        elif self.last_is_mold:
            fan_from_risk = 50

        fan_from_hum = 0
        if hum >= 80.0:
            fan_from_hum = 90
        elif hum >= 70.0:
            fan_from_hum = 65
        elif hum >= 62.0:
            fan_from_hum = 35

        self.fan_speed_pct = max(fan_from_risk, fan_from_hum)

    def trigger_beep(self, pattern: str = "test") -> None:
        if self.buzzer_muted and pattern != "test":
            return

        def _beep_worker() -> None:
            with self.lock:
                self.buzzer_beeping = True
            try:
                if pattern == "alert":
                    pulses = [(0.22, 0.12), (0.22, 0.12), (0.38, 0.0)]
                elif pattern == "warn":
                    pulses = [(0.15, 0.12), (0.15, 0.0)]
                elif pattern == "ok":
                    pulses = [(0.08, 0.0)]
                else:  # "test"
                    pulses = [(0.12, 0.08), (0.12, 0.0)]

                for on_t, off_t in pulses:
                    if self.buzzer_dev is not None:
                        self.buzzer_dev.on()
                    time.sleep(on_t)
                    if self.buzzer_dev is not None:
                        self.buzzer_dev.off()
                    if off_t > 0:
                        time.sleep(off_t)
            except Exception as e:
                print(f"[GPIO 24 Buzzer Error] {e}", file=sys.stderr)
            finally:
                with self.lock:
                    self.buzzer_beeping = False

        threading.Thread(target=_beep_worker, daemon=True).start()

    # -----------------------------------------------------------------------
    # Background Loops
    # -----------------------------------------------------------------------
    def _sensor_loop(self) -> None:
        while self.running:
            if self.dht_dev is not None:
                try:
                    t = self.dht_dev.temperature
                    h = self.humidity_pct if self.dht_dev.humidity is None else self.dht_dev.humidity
                    if t is not None and h is not None:
                        with self.lock:
                            self.temperature_c = round(float(t), 1)
                            self.humidity_pct = round(float(h), 1)
                            self.last_read_at = datetime.now().isoformat(timespec="seconds")
                            self._compute_auto_policy()
                            self._apply_actuators()
                except RuntimeError:
                    # DHT sensors frequently raise transient checksum RuntimeErrors; safe to ignore
                    pass
                except Exception as e:
                    print(f"[GPIO 4 DHT Read Error] {e}", file=sys.stderr)
            time.sleep(3.0)

    def _build_oled_lines(self) -> List[str]:
        t_str = f"{self.temperature_c:.1f}C" if self.temperature_c is not None else "--.-C"
        h_str = f"{self.humidity_pct:.1f}%" if self.humidity_pct is not None else "--.-%"
        rly_str = "ON" if self.relay_on else "OFF"
        mode_str = "AUTO" if self.auto_mode else "MAN"

        return [
            f"MycoScan AI [{mode_str}]",
            f"T:{t_str} H:{h_str}",
            f"{self.last_verdict[:10]} R:{self.last_risk_score}/100",
            f"FAN:{self.fan_speed_pct:3d}% RLY:{rly_str}",
        ]

    def _oled_loop(self) -> None:
        while self.running:
            with self.lock:
                lines = self._build_oled_lines()
                self.oled_lines = lines

            if self.oled_dev is not None:
                try:
                    img = Image.new("1", (self.oled_dev.width, self.oled_dev.height), "black")
                    draw = ImageDraw.Draw(img)
                    # Header divider line
                    draw.rectangle((0, 0, 127, 13), outline=255, fill=255)
                    draw.text((3, 2), lines[0], font=self.oled_font, fill=0)
                    draw.text((2, 18), lines[1], font=self.oled_font, fill=255)
                    draw.text((2, 33), lines[2], font=self.oled_font, fill=255)
                    draw.text((2, 48), lines[3], font=self.oled_font, fill=255)
                    self.oled_dev.display(img)
                except Exception as e:
                    print(f"[I2C OLED Draw Error] {e}", file=sys.stderr)

            time.sleep(1.0)

    # -----------------------------------------------------------------------
    # Public API Handlers
    # -----------------------------------------------------------------------
    def get_status(self) -> Dict[str, Any]:
        with self.lock:
            self.oled_lines = self._build_oled_lines()
            return {
                "connected": True,
                "mode": "hardware",
                "platform": "raspberry-pi-linux",
                "pins": {
                    "dht": PIN_DHT,
                    "oledSda": PIN_OLED_SDA,
                    "oledScl": PIN_OLED_SCL,
                    "relay": PIN_RELAY,
                    "fanPwm": PIN_FAN_PWM,
                    "buzzer": PIN_BUZZER,
                },
                "sensors": {
                    "temperatureC": self.temperature_c,
                    "humidityPct": self.humidity_pct,
                    "dhtType": DHT_TYPE,
                    "lastReadAt": self.last_read_at,
                },
                "actuators": {
                    "autoMode": self.auto_mode,
                    "relayOn": self.relay_on,
                    "fanSpeedPct": self.fan_speed_pct,
                    "buzzerMuted": self.buzzer_muted,
                    "buzzerBeeping": self.buzzer_beeping,
                },
                "oledLines": list(self.oled_lines),
                "hardwareNotes": list(hardware_notes),
            }

    def update_control(self, payload: Dict[str, Any]) -> Dict[str, Any]:
        beep_to_run: Optional[str] = None
        with self.lock:
            if "autoMode" in payload:
                self.auto_mode = bool(payload["autoMode"])
            if "relayOn" in payload:
                self.auto_mode = False
                self.relay_on = bool(payload["relayOn"])
            if "fanSpeedPct" in payload:
                self.auto_mode = False
                self.fan_speed_pct = max(0, min(100, int(payload["fanSpeedPct"])))
            if "buzzerMuted" in payload:
                self.buzzer_muted = bool(payload["buzzerMuted"])

            if self.auto_mode:
                self._compute_auto_policy()

            self._apply_actuators()

            if payload.get("testBeep"):
                beep_to_run = str(payload.get("beepPattern") or "test")

        if beep_to_run:
            self.trigger_beep(beep_to_run)

        return self.get_status()

    def handle_analysis_event(self, payload: Dict[str, Any]) -> Dict[str, Any]:
        beep_pattern: Optional[str] = None
        with self.lock:
            is_mold = bool(payload.get("isMold", False))
            risk = int(payload.get("humanRiskScore", 0) or 0)
            classification = str(payload.get("classification", "UNCERTAIN"))

            self.last_is_mold = is_mold
            self.last_risk_score = max(0, min(100, risk))
            if classification == "MOLD_CONFIRMED":
                self.last_verdict = "MOLD!"
            elif classification == "MOLD_SUSPECTED":
                self.last_verdict = "SUSPECT"
            elif classification == "SIMPLE_STAIN":
                self.last_verdict = "STAIN_OK"
            else:
                self.last_verdict = "CHECK"

            if self.auto_mode:
                self._compute_auto_policy()
                self._apply_actuators()

            if not self.buzzer_muted:
                if risk >= 70 or classification == "MOLD_CONFIRMED":
                    beep_pattern = "alert"
                elif risk >= 40 or is_mold:
                    beep_pattern = "warn"
                else:
                    beep_pattern = "ok"

        if beep_pattern:
            self.trigger_beep(beep_pattern)

        return self.get_status()

    def cleanup(self) -> None:
        self.running = False
        try:
            if self.fan_dev is not None:
                self.fan_dev.value = 0.0
                self.fan_dev.close()
            if self.relay_dev is not None:
                self.relay_dev.off()
                self.relay_dev.close()
            if self.buzzer_dev is not None:
                self.buzzer_dev.off()
                self.buzzer_dev.close()
            if self.dht_dev is not None:
                self.dht_dev.exit()
            if self.oled_dev is not None:
                self.oled_dev.clear()
        except Exception:
            pass


controller = PiHardwareController()


class HardwareRequestHandler(BaseHTTPRequestHandler):
    def log_message(self, format: str, *args: Any) -> None:
        # Suppress noisy per-poll HTTP logs
        return

    def _send_json(self, status_code: int, data: Dict[str, Any]) -> None:
        body = json.dumps(data).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self) -> None:
        if self.path == "/status" or self.path == "/health":
            self._send_json(200, controller.get_status())
        else:
            self._send_json(404, {"error": "Not Found"})

    def do_POST(self) -> None:
        length = int(self.headers.get("Content-Length", "0"))
        raw = self.rfile.read(length) if length > 0 else b"{}"
        try:
            payload = json.loads(raw.decode("utf-8") or "{}")
        except Exception:
            payload = {}

        if self.path == "/control":
            self._send_json(200, controller.update_control(payload))
        elif self.path == "/event/analysis":
            self._send_json(200, controller.handle_analysis_event(payload))
        else:
            self._send_json(404, {"error": "Not Found"})


def main() -> None:
    server = ThreadingHTTPServer(("127.0.0.1", PORT), HardwareRequestHandler)
    print(
        f"[PiHardware] Listening on http://127.0.0.1:{PORT} | "
        f"Pins(BCM): DHT=GPIO{PIN_DHT}, OLED=I2C(GPIO2/3), "
        f"Relay=GPIO{PIN_RELAY}, FanPWM=GPIO{PIN_FAN_PWM}, Buzzer=GPIO{PIN_BUZZER}"
    )

    def _shutdown(signum: int, frame: Any) -> None:
        print("\n[PiHardware] Shutting down GPIO safely...")
        controller.cleanup()
        threading.Thread(target=server.shutdown, daemon=True).start()
        sys.exit(0)

    signal.signal(signal.SIGINT, _shutdown)
    signal.signal(signal.SIGTERM, _shutdown)

    try:
        server.serve_forever()
    finally:
        controller.cleanup()


if __name__ == "__main__":
    main()
