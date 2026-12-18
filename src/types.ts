export interface VisualEvidence {
  texture: string;
  pattern: string;
  colors: string[];
  myceliumPresent: boolean;
  myceliumDescription: string;
  surfaceContext: string;
}

export interface DifferentialDiagnosis {
  isSmoothOrLinear: boolean;
  watermarkOrLimescalePossibility: string;
  foodOrSpillPossibility: string;
  scratchOrShadowPossibility: string;
  dustOrFiberPossibility: string;
  distinguishingReason: string;
}

export type MoldClassification = 
  | 'MOLD_CONFIRMED'   // 곰팡이 확정 (90~100%)
  | 'MOLD_SUSPECTED'   // 곰팡이 유력/의심 (60~89%)
  | 'SIMPLE_STAIN'     // 단순 얼룩/오염 (곰팡이 아님)
  | 'UNCERTAIN';       // 추가 정밀 확인 필요

export type SeverityLevel = 'NONE' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface MoldAnalysisResult {
  isMold: boolean;
  classification: MoldClassification;
  humanRiskScore: number; // 0 ~ 100 (인체 건강 및 일상생활 위험도 지수)
  confidenceScore?: number; // 하위 호환용 (기존 캐시 기록 대응)
  summaryVerdict: string;
  visualEvidence: VisualEvidence;
  differentialDiagnosis: DifferentialDiagnosis;
  moldTypeEstimate: string;
  severityLevel: SeverityLevel;
  actionPlan: string[];
  preventionTips: string[];
  analysisNarrative: string;
  analyzedAt: string;
}

export interface SampleImage {
  id: string;
  title: string;
  category: 'mold' | 'stain';
  description: string;
  dataUrl: string;
  previewUrl: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface PiHardwareStatus {
  connected: boolean;
  mode: 'hardware' | 'virtual';
  platform: string;
  pins: {
    dht: number;      // GPIO 4 (S)
    oledSda: number;  // GPIO 2 (I2C SDA)
    oledScl: number;  // GPIO 3 (I2C SCL)
    relay: number;    // GPIO 17 (IN1 - 신호등 LED)
    fanPwm: number;   // GPIO 18 (환풍기 PWM)
    buzzer: number;   // GPIO 24 (+)
  };
  sensors: {
    temperatureC: number | null;
    humidityPct: number | null;
    dhtType: string;
    lastReadAt: string | null;
  };
  actuators: {
    autoMode: boolean;
    relayOn: boolean;
    fanSpeedPct: number;
    buzzerMuted: boolean;
    buzzerBeeping: boolean;
  };
  oledLines: string[];
  hardwareNotes?: string[];
}
