import React, { useEffect, useState, useCallback } from "react";
import {
  Cpu,
  Thermometer,
  Droplets,
  Fan,
  Lightbulb,
  Volume2,
  VolumeX,
  Monitor,
  Camera,
  RefreshCw,
  Zap,
} from "lucide-react";
import { PiHardwareStatus } from "../types";
import { useLanguage } from "../context/LanguageContext";

interface RaspberryPiPanelProps {
  refreshTrigger?: number;
  onPiCameraCapture?: (imageBase64: string, mimeType: string) => void;
}

export const RaspberryPiPanel: React.FC<RaspberryPiPanelProps> = ({
  refreshTrigger = 0,
  onPiCameraCapture,
}) => {
  const { language } = useLanguage();
  const isKo = language === "ko";

  const [status, setStatus] = useState<PiHardwareStatus | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isCapturingCam, setIsCapturingCam] = useState(false);
  const [camMessage, setCamMessage] = useState<string | null>(null);

  const fetchStatus = useCallback(async () => {
    try {
      const res = await fetch("/api/pi/status");
      if (res.ok) {
        const data: PiHardwareStatus = await res.json();
        setStatus(data);
      }
    } catch (err) {
      console.warn("Failed to fetch Raspberry Pi GPIO status:", err);
    }
  }, []);

  useEffect(() => {
    fetchStatus();
    const timer = setInterval(fetchStatus, 3000);
    return () => clearInterval(timer);
  }, [fetchStatus, refreshTrigger]);

  const sendControl = async (payload: Record<string, unknown>) => {
    setIsUpdating(true);
    try {
      const res = await fetch("/api/pi/control", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const updated: PiHardwareStatus = await res.json();
        setStatus(updated);
      }
    } catch (err) {
      console.warn("Pi control error:", err);
    } finally {
      setIsUpdating(false);
    }
  };

  const handlePiCameraCapture = async () => {
    setIsCapturingCam(true);
    setCamMessage(null);
    try {
      const res = await fetch("/api/pi/camera-capture", { method: "POST" });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Camera capture unavailable");
      }
      if (onPiCameraCapture && data.imageBase64) {
        onPiCameraCapture(data.imageBase64, data.mimeType || "image/jpeg");
      }
    } catch (err: any) {
      setCamMessage(err.message);
    } finally {
      setIsCapturingCam(false);
    }
  };

  if (!status) {
    return null;
  }

  const isHardware = status.mode === "hardware" && status.connected;
  const hum = status.sensors.humidityPct;
  const temp = status.sensors.temperatureC;
  const highHumidityWarning = hum !== null && hum >= 65;

  return (
    <div className="p-3.5 sm:p-5 rounded-xl bg-[#0d0f14] border border-white/10 shadow-xl space-y-3.5 font-sans">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div
            className={`p-1.5 rounded border ${
              isHardware
                ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                : "bg-sky-500/10 text-sky-400 border-sky-500/25"
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <span>{isKo ? "라즈베리 파이 GPIO 제어" : "Raspberry Pi GPIO Hub"}</span>
              <span
                className={`text-[9px] px-1.5 py-0.5 rounded font-bold ${
                  isHardware
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                    : "bg-slate-800 text-slate-300 border border-white/10"
                }`}
              >
                {isHardware
                  ? isKo
                    ? "실제 하드웨어 연결됨"
                    : "HARDWARE LIVE"
                  : isKo
                  ? "가상 제어 모드"
                  : "VIRTUAL PREVIEW"}
              </span>
            </h3>
            <p className="text-[10px] font-mono text-slate-500">
              BCM: DHT={status.pins.dht} · OLED=I2C({status.pins.oledSda}/{status.pins.oledScl}) · RLY={status.pins.relay} · FAN={status.pins.fanPwm} · BUZ={status.pins.buzzer}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={isUpdating}
            onClick={() => sendControl({ autoMode: !status.actuators.autoMode })}
            className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold uppercase border transition active:scale-95 flex items-center gap-1 ${
              status.actuators.autoMode
                ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                : "bg-amber-500/15 text-amber-300 border-amber-500/30"
            }`}
          >
            <Zap className="w-3 h-3" />
            <span>
              {status.actuators.autoMode
                ? isKo
                  ? "자동 연동"
                  : "AUTO"
                : isKo
                ? "수동 제어"
                : "MANUAL"}
            </span>
          </button>
          <button
            type="button"
            onClick={fetchStatus}
            className="p-1.5 rounded bg-[#050608] hover:bg-slate-800 text-slate-400 hover:text-white border border-white/10 transition"
            title={isKo ? "상태 새로고침" : "Refresh GPIO"}
          >
            <RefreshCw className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Top Grid: DHT Sensor (GPIO 4) + OLED I2C Mirror (GPIO 2/3) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {/* DHT22/11 Sensor Card (GPIO 4) */}
        <div className="p-3 rounded-lg bg-[#050608] border border-white/5 space-y-2">
          <div className="flex items-center justify-between text-[10px] font-mono">
            <span className="text-slate-400 uppercase font-bold">
              {isKo ? `온습도 센서 (${status.sensors.dhtType})` : `DHT Sensor (${status.sensors.dhtType})`}
            </span>
            <span className="px-1.5 py-0.5 rounded bg-white/5 text-emerald-400 border border-white/10">
              GPIO {status.pins.dht}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-0.5">
            <div className="flex items-center gap-2">
              <Thermometer className="w-4 h-4 text-amber-400 shrink-0" />
              <div>
                <div className="text-sm font-mono font-bold text-white">
                  {temp !== null ? `${temp.toFixed(1)}°C` : "--.-°C"}
                </div>
                <div className="text-[9px] text-slate-500 font-mono">
                  {isKo ? "온도" : "TEMP"}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Droplets
                className={`w-4 h-4 shrink-0 ${
                  highHumidityWarning ? "text-rose-400 animate-pulse" : "text-cyan-400"
                }`}
              />
              <div>
                <div
                  className={`text-sm font-mono font-bold ${
                    highHumidityWarning ? "text-rose-300" : "text-white"
                  }`}
                >
                  {hum !== null ? `${hum.toFixed(1)}%` : "--.-%"}
                </div>
                <div className="text-[9px] text-slate-500 font-mono">
                  {isKo ? (highHumidityWarning ? "고습 주의" : "습도") : "HUMID"}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SSD1306 I2C OLED Display Preview (GPIO 2, 3) */}
        <div className="p-3 rounded-lg bg-[#050608] border border-cyan-500/20 space-y-1.5">
          <div className="flex items-center justify-between text-[10px] font-mono">
            <span className="text-cyan-300 uppercase font-bold flex items-center gap-1">
              <Monitor className="w-3 h-3" />
              {isKo ? "OLED 화면 출력" : "OLED Display"}
            </span>
            <span className="px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
              I2C GPIO {status.pins.oledSda}/{status.pins.oledScl}
            </span>
          </div>
          <div className="p-2 rounded bg-black border border-cyan-500/30 font-mono text-[10px] leading-tight text-cyan-300 shadow-inner space-y-0.5">
            {status.oledLines.map((line, i) => (
              <div
                key={i}
                className={
                  i === 0
                    ? "bg-cyan-400/90 text-black font-bold px-1 rounded-xs truncate"
                    : "px-1 truncate"
                }
              >
                {line}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Actuator Controls: Relay LED (GPIO 17), Fan PWM (GPIO 18), Buzzer (GPIO 24) */}
      <div className="space-y-2.5">
        <div className="grid grid-cols-2 gap-2.5">
          {/* Relay Signal Traffic LED (GPIO 17) */}
          <button
            type="button"
            disabled={isUpdating}
            onClick={() => sendControl({ relayOn: !status.actuators.relayOn })}
            className={`p-2.5 rounded-lg border text-left transition active:scale-98 flex items-center justify-between ${
              status.actuators.relayOn
                ? "bg-rose-500/15 border-rose-500/40 text-rose-200"
                : "bg-[#050608] border-white/10 text-slate-300 hover:border-white/20"
            }`}
          >
            <div className="space-y-0.5 min-w-0">
              <div className="text-[10px] font-mono text-slate-400 uppercase flex items-center gap-1">
                <span>GPIO {status.pins.relay} · IN1</span>
              </div>
              <div className="text-xs font-mono font-bold truncate">
                {isKo ? "신호등 LED 릴레이" : "Signal LED Relay"}
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <Lightbulb
                className={`w-4 h-4 ${
                  status.actuators.relayOn ? "text-rose-400 fill-rose-400/30" : "text-slate-500"
                }`}
              />
              <span className="text-[10px] font-mono font-bold">
                {status.actuators.relayOn ? "ON" : "OFF"}
              </span>
            </div>
          </button>

          {/* Buzzer (GPIO 24) */}
          <div className="p-2.5 rounded-lg bg-[#050608] border border-white/10 flex items-center justify-between gap-2">
            <div className="space-y-0.5 min-w-0">
              <div className="text-[10px] font-mono text-slate-400 uppercase">
                GPIO {status.pins.buzzer} (+)
              </div>
              <div className="text-xs font-mono font-bold text-slate-200 truncate">
                {isKo ? "경고 부저" : "Alert Buzzer"}
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                disabled={isUpdating}
                onClick={() => sendControl({ testBeep: true, beepPattern: "test" })}
                className="px-2 py-1 rounded bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 text-[10px] font-mono font-bold transition active:scale-95"
              >
                {isKo ? "테스트" : "BEEP"}
              </button>
              <button
                type="button"
                disabled={isUpdating}
                onClick={() => sendControl({ buzzerMuted: !status.actuators.buzzerMuted })}
                className={`p-1.5 rounded border transition ${
                  status.actuators.buzzerMuted
                    ? "bg-rose-500/15 text-rose-400 border-rose-500/30"
                    : "bg-white/5 text-slate-300 border-white/10 hover:text-white"
                }`}
                title={status.actuators.buzzerMuted ? "Unmute" : "Mute"}
              >
                {status.actuators.buzzerMuted ? (
                  <VolumeX className="w-3.5 h-3.5" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Exhaust Fan Motor PWM Slider (GPIO 18) */}
        <div className="p-3 rounded-lg bg-[#050608] border border-white/5 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-slate-300 font-bold flex items-center gap-1.5">
              <Fan
                className={`w-3.5 h-3.5 text-emerald-400 ${
                  status.actuators.fanSpeedPct > 0 ? "animate-spin" : ""
                }`}
                style={{
                  animationDuration:
                    status.actuators.fanSpeedPct >= 75
                      ? "0.6s"
                      : status.actuators.fanSpeedPct >= 40
                      ? "1.2s"
                      : "2.2s",
                }}
              />
              <span>
                {isKo ? "환풍기 팬 모터 PWM" : "Exhaust Fan PWM"} (GPIO {status.pins.fanPwm})
              </span>
            </span>
            <span className="text-emerald-400 font-bold">{status.actuators.fanSpeedPct}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={status.actuators.fanSpeedPct}
            onChange={(e) => sendControl({ fanSpeedPct: Number(e.target.value) })}
            className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-emerald-500"
          />
          <div className="flex justify-between text-[9px] font-mono text-slate-500">
            <button type="button" onClick={() => sendControl({ fanSpeedPct: 0 })} className="hover:text-white">
              0% (OFF)
            </button>
            <button type="button" onClick={() => sendControl({ fanSpeedPct: 40 })} className="hover:text-white">
              40%
            </button>
            <button type="button" onClick={() => sendControl({ fanSpeedPct: 70 })} className="hover:text-white">
              70%
            </button>
            <button type="button" onClick={() => sendControl({ fanSpeedPct: 100 })} className="hover:text-white">
              100% (MAX)
            </button>
          </div>
        </div>
      </div>

      {/* Optional Pi Local Camera Direct Capture Button */}
      {onPiCameraCapture && (
        <div className="pt-1 space-y-1.5">
          <button
            type="button"
            disabled={isCapturingCam}
            onClick={handlePiCameraCapture}
            className="w-full py-2 px-3 rounded-lg bg-[#050608] hover:bg-[#131722] border border-white/10 hover:border-emerald-500/40 text-xs font-mono text-slate-200 flex items-center justify-center gap-2 transition active:scale-98 disabled:opacity-50"
          >
            <Camera className="w-3.5 h-3.5 text-emerald-400" />
            <span>
              {isCapturingCam
                ? isKo
                  ? "라즈베리 파이 카메라 촬영 중..."
                  : "Capturing from Pi Camera..."
                : isKo
                ? "라즈베리 파이 연결 카메라로 즉시 촬영 & 분석"
                : "Capture & Analyze via Pi Camera"}
            </span>
          </button>
          {camMessage && (
            <p className="text-[10px] font-mono text-amber-400/90 leading-relaxed">
              {camMessage}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
