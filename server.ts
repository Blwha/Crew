import express from "express";
import path from "path";
import os from "os";
import fs from "fs/promises";
import { execFile } from "child_process";
import { promisify } from "util";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const execFileAsync = promisify(execFile);
const PI_HARDWARE_URL = process.env.PI_HARDWARE_URL || "http://127.0.0.1:5001";

const app = express();
const PORT = 3000;

// Body parser with larger payload support for base64 images
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

// Lazy GoogleGenAI initialization
let aiClient: GoogleGenAI | null = null;
function getAi(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is not set in environment.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

/**
 * Resilient multi-model pool ordered by current availability, throughput, and multimodal vision fidelity.
 */
const MODEL_PRIORITY_POOL = [
  "gemini-flash-lite-latest",
  "gemini-3.5-flash-lite",
  "gemini-3.8-flash",
  "gemini-flash-latest",
  "gemini-3.1-flash-lite",
];

/**
 * Executes generateContent with immediate multi-model fallback and backoff
 * for handling temporary 503 (high demand), 429 (rate limits), or regional server overloads.
 */
async function generateContentWithRetry(
  ai: GoogleGenAI,
  params: Parameters<typeof ai.models.generateContent>[0]
) {
  const requestedModel = params.model || MODEL_PRIORITY_POOL[0];

  // Prioritize requested model, then fall through the rest of the available candidate pool
  const modelsToTry = [
    requestedModel,
    ...MODEL_PRIORITY_POOL.filter((m) => m !== requestedModel),
  ];

  let lastError: any = null;
  const maxRounds = 2;

  for (let round = 1; round <= maxRounds; round++) {
    for (let modelIdx = 0; modelIdx < modelsToTry.length; modelIdx++) {
      const modelName = modelsToTry[modelIdx];

      try {
        const response = await ai.models.generateContent({
          ...params,
          model: modelName,
        });
        if (modelName !== requestedModel || round > 1) {
          console.log(
            `[Gemini API] Successfully processed request using fallback model: ${modelName} (round ${round})`
          );
        }
        return response;
      } catch (err: any) {
        lastError = err;
        const errMsg = String(err?.message || JSON.stringify(err) || "");
        const status = err?.status || err?.code || err?.error?.code;

        console.warn(
          `[Gemini API] Model ${modelName} (round ${round}) failed: ${errMsg.slice(0, 160)}`
        );

        const isTransient =
          status === 503 ||
          status === 429 ||
          status === 500 ||
          status === 504 ||
          errMsg.includes("503") ||
          errMsg.includes("429") ||
          errMsg.includes("high demand") ||
          errMsg.includes("UNAVAILABLE") ||
          errMsg.includes("RESOURCE_EXHAUSTED") ||
          errMsg.includes("overloaded") ||
          errMsg.includes("fetch failed");

        if (!isTransient) {
          // Non-transient error (e.g. fatal validation error), rethrow immediately
          throw err;
        }

        // On 503 high-demand or 429 rate limit, immediately switch to the next candidate model in pool!
      }
    }

    // If all models in the pool failed in round 1 with transient errors, brief backoff before second round
    if (round < maxRounds) {
      const backoffDelay = 1000 + Math.random() * 500;
      console.log(`[Gemini API] All models experienced transient demand spikes in round 1. Retrying pool in ${Math.round(backoffDelay)}ms...`);
      await new Promise((resolve) => setTimeout(resolve, backoffDelay));
    }
  }

  throw lastError;
}

function extractErrorMessage(error: any): string {
  if (!error) return "알 수 없는 오류가 발생했습니다.";
  const rawMsg = error.message || (typeof error === "object" ? JSON.stringify(error) : String(error));
  
  if (rawMsg.includes("503") || rawMsg.includes("high demand") || rawMsg.includes("UNAVAILABLE")) {
    return "AI 분석 모델이 일시적으로 높은 트래픽(503 High Demand)을 처리 중입니다. '다시 분석하기' 버튼을 누르면 즉시 재시도됩니다.";
  }
  if (rawMsg.includes("429") || rawMsg.includes("RESOURCE_EXHAUSTED")) {
    return "API 호출 제한에 도달했습니다. 잠시 후 다시 시도해 주세요.";
  }

  try {
    const parsed = JSON.parse(rawMsg);
    if (parsed?.error?.message) {
      return parsed.error.message;
    }
  } catch {
    // rawMsg is not JSON string
  }
  return rawMsg;
}

const LANGUAGE_NAMES: Record<string, string> = {
  ko: "Korean (한국어)",
  en: "English",
  zh: "Simplified Chinese (简体中文)",
  ja: "Japanese (日本語)",
  ru: "Russian (Русский)",
  es: "Spanish (Español)",
  de: "German (Deutsch)",
  fr: "French (Français)",
};

const getSystemPrompt = (lang: string = "ko") => {
  const langName = LANGUAGE_NAMES[lang] || "Korean (한국어)";
  return `You are a forensic vision AI expert specializing in bio-organic contaminant discrimination (distinguishing mold/fungal hyphae from inorganic stains, watermarks, limescale, food splatters, scratches, and shadows).

CRITICAL SCIENTIFIC RULES:
1. Morphology & Pattern: Mold exhibits irregular circular colony clustering, web-like mycelium hyphae branching, and three-dimensional velvety/powdery spore textures.
2. Color Spectrum: Mold exhibits multi-layered chromatic dispersion (blending black, blue-gray, olive green, white, ochre/brown).
3. Differential Exclusion (CRITICAL): Do NOT mistake watermarks, limescale, food spills, mechanical scratches, shadows, or dust lint for mold. Surfaces with smooth sheen or uniform single-color linear markings must be identified as simple stains.
4. Language Requirement: You MUST output all text explanations, summaryVerdict, visual evidence descriptions, differential rationale, actionPlan items, preventionTips, and analysisNarrative strictly in ${langName}.
5. Human & Daily Living Hazard Index (humanRiskScore): Evaluate how dangerous the detected substance is to human health (respiratory irritation, allergic reactions, asthma triggers, mycotoxin exposure, skin contact) and daily living environments (hygiene contamination, spore spread to bedding/food/airways, structural degradation) on a 0 to 100 scale:
   - 0–19 (Safe / Negligible): Harmless non-biological stains (watermarks, limescale, scratches, shadows, minor dust) with no toxicity or biological spread risk.
   - 20–39 (Low Risk): Minor surface hygiene concern or uncertain trace requiring routine cleaning and observation.
   - 40–69 (Moderate Risk): Active fungal growth capable of triggering allergies, mild respiratory irritation, odor, and gradual indoor spread.
   - 70–89 (High Risk): Dense mold colony posing significant respiratory/allergic hazards, potential mycotoxin release, and contamination of living spaces.
   - 90–100 (Critical Risk): Severe toxic/black mold or widespread spore contamination posing immediate health danger to residents (children, elderly, immunocompromised) and severe living environment damage.`;
};

// API route: Analyze mold
app.post("/api/analyze-mold", async (req, res) => {
  try {
    const { imageBase64, mimeType = "image/jpeg", customNotes, language = "ko" } = req.body;

    if (!imageBase64) {
      return res.status(400).json({ error: "이미지 데이터가 전달되지 않았습니다." });
    }

    // Clean base64 string if data URL prefix is attached
    const cleanBase64 = imageBase64.replace(/^data:image\/[a-zA-Z0-9+]+;base64,/, "");

    const ai = getAi();
    const targetLangName = LANGUAGE_NAMES[language] || "Korean (한국어)";

    const userPromptText = `Perform a comprehensive forensic vision inspection of the provided image to discriminate between fungal mold and simple stains.
${customNotes ? `User context / notes: "${customNotes}"` : ""}

Target Language for all output text fields: ${targetLangName}.

Follow this 3-stage discrimination pipeline and respond in valid JSON:
1. Visual Evidence Analysis (fine surface texture, velvety spore presence, branching mycelium hyphae, circular/irregular colony clustering, chromatic color distribution)
2. Differential Diagnosis (evaluating against watermarks, limescale, food splatter, mechanical scratches, lighting shadows, dust lint)
3. Verdict & Remediation (isMold boolean, classification [MOLD_CONFIRMED | MOLD_SUSPECTED | SIMPLE_STAIN | UNCERTAIN], humanRiskScore [0-100 representing danger to human health and daily living], severityLevel [NONE | LOW | MEDIUM | HIGH | CRITICAL], step-by-step chemical action plan, preventive environmental control protocol, and a detailed expert narrative in ${targetLangName}).`;

    const response = await generateContentWithRetry(ai, {
      model: "gemini-flash-lite-latest",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: cleanBase64,
            },
          },
          {
            text: userPromptText,
          },
        ],
      },
      config: {
        systemInstruction: getSystemPrompt(language),
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isMold: {
              type: Type.BOOLEAN,
              description: "곰팡이 존재 여부 (true/false)",
            },
            classification: {
              type: Type.STRING,
              description: "판정 분류: MOLD_CONFIRMED | MOLD_SUSPECTED | SIMPLE_STAIN | UNCERTAIN",
            },
            humanRiskScore: {
              type: Type.NUMBER,
              description: "인체 건강 및 일상생활에 미치는 위험도 수치 (0: 인체·생활 무해/안전 ~ 100: 즉각적 건강 및 생활 환경 치명적 위험)",
            },
            summaryVerdict: {
              type: Type.STRING,
              description: "한 문장 핵심 결론 (예: 흑색 균사체가 관찰되는 전형적인 클라도스포리움 곰팡이 군집입니다.)",
            },
            visualEvidence: {
              type: Type.OBJECT,
              properties: {
                texture: {
                  type: Type.STRING,
                  description: "표면 질감 분석 (솜털, 포자형성, 매끄러움, 거친 정도 등)",
                },
                pattern: {
                  type: Type.STRING,
                  description: "형태 및 분포 패턴 (불규칙 원형 군집, 방사상 확산, 선형, 점상 등)",
                },
                colors: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "식별된 색상 목록 (흑색, 청록색, 백색, 황갈색 등)",
                },
                myceliumPresent: {
                  type: Type.BOOLEAN,
                  description: "거미줄 형태의 균사체 관찰 여부",
                },
                myceliumDescription: {
                  type: Type.STRING,
                  description: "균사체/포자 관련 시각적 증거 상세 설명",
                },
                surfaceContext: {
                  type: Type.STRING,
                  description: "오염 발생 기질/표면 추정 (욕실 실리콘, 벽지, 타일 메지, 목재 등)",
                },
              },
              required: ["texture", "pattern", "colors", "myceliumPresent", "myceliumDescription", "surfaceContext"],
            },
            differentialDiagnosis: {
              type: Type.OBJECT,
              properties: {
                isSmoothOrLinear: {
                  type: Type.BOOLEAN,
                  description: "질감이 매끄럽거나 단일 색상의 선형 자국인가?",
                },
                watermarkOrLimescalePossibility: {
                  type: Type.STRING,
                  description: "물때 및 석회 잔여물 가능성 비교 검증 내용",
                },
                foodOrSpillPossibility: {
                  type: Type.STRING,
                  description: "음식물 및 액체 얼룩 가능성 비교 검증 내용",
                },
                scratchOrShadowPossibility: {
                  type: Type.STRING,
                  description: "마모/긁힘/그림자 왜곡 가능성 비교 검증 내용",
                },
                dustOrFiberPossibility: {
                  type: Type.STRING,
                  description: "먼지 뭉치/섬유 보풀 가능성 비교 검증 내용",
                },
                distinguishingReason: {
                  type: Type.STRING,
                  description: "단순 얼룩과 곰팡이를 감별한 결정적 핵심 논거",
                },
              },
              required: [
                "isSmoothOrLinear",
                "watermarkOrLimescalePossibility",
                "foodOrSpillPossibility",
                "scratchOrShadowPossibility",
                "dustOrFiberPossibility",
                "distinguishingReason",
              ],
            },
            moldTypeEstimate: {
              type: Type.STRING,
              description: "추정되는 균종 또는 오염원 명칭 (예: 클라도스포리움, 아스페르길루스, 페니실륨, 유기성 얼룩, 석회질 물때 등)",
            },
            severityLevel: {
              type: Type.STRING,
              description: "위험도 등급: NONE | LOW | MEDIUM | HIGH | CRITICAL",
            },
            actionPlan: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "권장 대응 조치 단계별 목록 (안전 수칙, 세정제, 물리적 제거, 환기 등)",
            },
            preventionTips: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "재발 방지 및 실내 환경 관리 요령",
            },
            analysisNarrative: {
              type: Type.STRING,
              description: "비전 AI 전문가의 종합 소견서 (전문적이고 친절한 분석 리포트 전문)",
            },
          },
          required: [
            "isMold",
            "classification",
            "humanRiskScore",
            "summaryVerdict",
            "visualEvidence",
            "differentialDiagnosis",
            "moldTypeEstimate",
            "severityLevel",
            "actionPlan",
            "preventionTips",
            "analysisNarrative",
          ],
        },
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("AI 모델로부터 응답을 받지 못했습니다.");
    }

    const parsed = JSON.parse(text);
    parsed.analyzedAt = new Date().toISOString();

    // Push verdict to Raspberry Pi GPIO daemon (OLED, Relay LED, Fan PWM, Buzzer)
    await notifyPiAnalysisResult(parsed);

    return res.json(parsed);
  } catch (error: any) {
    console.error("Analysis error:", error);
    const friendlyError = extractErrorMessage(error);
    return res.status(500).json({
      error: friendlyError || "이미지 분석 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.",
    });
  }
});

// API route: Follow-up question with image context
app.post("/api/ask-expert", async (req, res) => {
  try {
    const { imageBase64, mimeType = "image/jpeg", previousAnalysis, question, language = "ko" } = req.body;

    if (!question) {
      return res.status(400).json({ error: "Question content is required." });
    }

    const ai = getAi();
    const parts: any[] = [];
    const targetLangName = LANGUAGE_NAMES[language] || "Korean (한국어)";

    if (imageBase64) {
      const cleanBase64 = imageBase64.replace(/^data:image\/[a-zA-Z0-9+]+;base64,/, "");
      parts.push({
        inlineData: {
          mimeType: mimeType,
          data: cleanBase64,
        },
      });
    }

    const promptText = `You are a forensic vision AI expert in mold analysis.
The user is asking a follow-up question regarding the recent optical analysis.

[Previous Analysis Summary]
- Verdict: ${previousAnalysis?.isMold ? "MOLD DETECTED" : "SIMPLE STAIN / NON-MOLD"}
- Human & Daily Life Risk Score: ${previousAnalysis?.humanRiskScore ?? previousAnalysis?.confidenceScore ?? 0}/100 (Severity: ${previousAnalysis?.severityLevel || "N/A"})
- Taxon/Estimate: ${previousAnalysis?.moldTypeEstimate || "N/A"}
- Summary Verdict: ${previousAnalysis?.summaryVerdict || ""}

[User Question]
${question}

Provide an authoritative, scientifically accurate, and helpful response strictly in ${targetLangName}. Include practical instructions, chemical safety measures (PPE, masks, ventilation), and proper dilution/application methods if relevant.`;

    parts.push({ text: promptText });

    const response = await generateContentWithRetry(ai, {
      model: "gemini-flash-lite-latest",
      contents: { parts },
      config: {
        systemInstruction: getSystemPrompt(language),
      },
    });

    return res.json({ answer: response.text });
  } catch (error: any) {
    console.error("Ask expert error:", error);
    const friendlyError = extractErrorMessage(error);
    return res.status(500).json({
      error: friendlyError || "An error occurred during expert consultation.",
    });
  }
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// ---------------------------------------------------------------------------
// Raspberry Pi GPIO / Sensor / Actuator Bridge
// Pins: DHT=GPIO4, OLED=I2C(GPIO2/3), Relay=GPIO17, FanPWM=GPIO18, Buzzer=GPIO24
// ---------------------------------------------------------------------------
const virtualPiState = {
  connected: false,
  mode: "virtual" as const,
  platform: process.platform,
  pins: {
    dht: 4,
    oledSda: 2,
    oledScl: 3,
    relay: 17,
    fanPwm: 18,
    buzzer: 24,
  },
  sensors: {
    temperatureC: null as number | null,
    humidityPct: null as number | null,
    dhtType: process.env.DHT_TYPE || "DHT22",
    lastReadAt: null as string | null,
  },
  actuators: {
    autoMode: true,
    relayOn: false,
    fanSpeedPct: 0,
    buzzerMuted: false,
    buzzerBeeping: false,
  },
  lastVerdict: "STANDBY",
  lastRiskScore: 0,
  oledLines: [
    "MycoScan AI [VIRT]",
    "T:--.-C H:--.-%",
    "STANDBY R:0/100",
    "FAN:  0% RLY:OFF",
  ],
  hardwareNotes: [
    "Raspberry Pi GPIO daemon (127.0.0.1:5001) 미연결 — 가상 미리보기 모드",
  ],
};

function refreshVirtualOledLines() {
  const modeStr = virtualPiState.actuators.autoMode ? "AUTO" : "MAN";
  const rlyStr = virtualPiState.actuators.relayOn ? "ON" : "OFF";
  const fanStr = String(virtualPiState.actuators.fanSpeedPct).padStart(3, " ");
  virtualPiState.oledLines = [
    `MycoScan AI [${modeStr}]`,
    `T:${virtualPiState.sensors.temperatureC ?? "--.-"}C H:${virtualPiState.sensors.humidityPct ?? "--.-"}%`,
    `${virtualPiState.lastVerdict.slice(0, 10)} R:${virtualPiState.lastRiskScore}/100`,
    `FAN:${fanStr}% RLY:${rlyStr}`,
  ];
}

async function fetchPiDaemon(endpoint: string, options?: RequestInit) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 1200);
  try {
    const resp = await fetch(`${PI_HARDWARE_URL}${endpoint}`, {
      ...options,
      signal: controller.signal,
    });
    if (!resp.ok) {
      throw new Error(`Pi daemon HTTP ${resp.status}`);
    }
    return await resp.json();
  } finally {
    clearTimeout(timer);
  }
}

async function notifyPiAnalysisResult(parsed: any) {
  const isMold = Boolean(parsed?.isMold);
  const risk = Math.max(0, Math.min(100, Math.round(Number(parsed?.humanRiskScore ?? 0))));
  const classification = String(parsed?.classification || "UNCERTAIN");

  virtualPiState.lastRiskScore = risk;
  virtualPiState.lastVerdict =
    classification === "MOLD_CONFIRMED"
      ? "MOLD!"
      : classification === "MOLD_SUSPECTED"
      ? "SUSPECT"
      : classification === "SIMPLE_STAIN"
      ? "STAIN_OK"
      : "CHECK";

  if (virtualPiState.actuators.autoMode) {
    virtualPiState.actuators.relayOn = isMold || risk >= 50;
    virtualPiState.actuators.fanSpeedPct =
      risk >= 80 ? 100 : risk >= 60 ? 80 : risk >= 40 ? 55 : isMold ? 50 : 0;
  }
  refreshVirtualOledLines();

  try {
    await fetchPiDaemon("/event/analysis", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isMold, humanRiskScore: risk, classification }),
    });
  } catch {
    // Daemon not running (normal in cloud preview or non-Pi dev mode)
  }
}

app.get("/api/pi/status", async (req, res) => {
  try {
    const liveStatus = await fetchPiDaemon("/status");
    return res.json(liveStatus);
  } catch {
    refreshVirtualOledLines();
    return res.json(virtualPiState);
  }
});

app.post("/api/pi/control", async (req, res) => {
  const payload = req.body || {};
  try {
    const liveStatus = await fetchPiDaemon("/control", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return res.json(liveStatus);
  } catch {
    if ("autoMode" in payload) {
      virtualPiState.actuators.autoMode = Boolean(payload.autoMode);
    }
    if ("relayOn" in payload) {
      virtualPiState.actuators.autoMode = false;
      virtualPiState.actuators.relayOn = Boolean(payload.relayOn);
    }
    if ("fanSpeedPct" in payload) {
      virtualPiState.actuators.autoMode = false;
      virtualPiState.actuators.fanSpeedPct = Math.max(
        0,
        Math.min(100, Math.round(Number(payload.fanSpeedPct) || 0))
      );
    }
    if ("buzzerMuted" in payload) {
      virtualPiState.actuators.buzzerMuted = Boolean(payload.buzzerMuted);
    }
    if (virtualPiState.actuators.autoMode) {
      const risk = virtualPiState.lastRiskScore;
      virtualPiState.actuators.relayOn = risk >= 50;
      virtualPiState.actuators.fanSpeedPct =
        risk >= 80 ? 100 : risk >= 60 ? 80 : risk >= 40 ? 55 : 0;
    }
    refreshVirtualOledLines();
    return res.json(virtualPiState);
  }
});

app.post("/api/pi/camera-capture", async (req, res) => {
  const tmpFile = path.join(os.tmpdir(), `mycoscan_rpi_${Date.now()}.jpg`);
  const candidates: Array<{ cmd: string; args: string[] }> = [
    { cmd: "rpicam-still", args: ["-n", "-t", "500", "--width", "1280", "--height", "720", "-o", tmpFile] },
    { cmd: "libcamera-still", args: ["-n", "-t", "500", "--width", "1280", "--height", "720", "-o", tmpFile] },
    { cmd: "fswebcam", args: ["-r", "1280x720", "--no-banner", tmpFile] },
  ];

  for (const candidate of candidates) {
    try {
      await execFileAsync(candidate.cmd, candidate.args, { timeout: 8000 });
      const buffer = await fs.readFile(tmpFile);
      await fs.unlink(tmpFile).catch(() => {});
      const base64 = buffer.toString("base64");
      return res.json({
        imageBase64: `data:image/jpeg;base64,${base64}`,
        mimeType: "image/jpeg",
        driver: candidate.cmd,
      });
    } catch {
      await fs.unlink(tmpFile).catch(() => {});
    }
  }

  return res.status(404).json({
    error: "라즈베리 파이 로컬 카메라(rpicam-still / libcamera-still / fswebcam)를 찾지 못했습니다. 상단 브라우저 카메라 또는 파일 업로드를 사용해 주세요.",
  });
});

// Start Express server and mount Vite
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Mold Vision AI Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
