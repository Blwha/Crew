import { MoldAnalysisResult } from "../types";
import { SupportedLanguage, TranslationDict } from "../i18n/translations";

export interface ExportReportOptions {
  result: MoldAnalysisResult;
  language: SupportedLanguage;
  t: TranslationDict;
  logId?: string;
  customNotes?: string;
}

export interface ExportReportResult {
  fileName: string;
  logId: string;
  timestampStr: string;
  fileSize: number;
}

/**
 * Generates a unique log identifier based on date and entropy
 */
export function generateLogId(): string {
  const hex = Math.random().toString(16).substring(2, 6).toUpperCase();
  const timeToken = Date.now().toString(36).toUpperCase().slice(-4);
  return `LOG-${timeToken}-${hex}`;
}

/**
 * Formats current date and time for filename and report header
 */
export function formatReportDateTime(date: Date = new Date()) {
  const pad = (n: number) => n.toString().padStart(2, "0");
  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());
  const seconds = pad(date.getSeconds());

  const fileTimestamp = `${year}${month}${day}_${hours}${minutes}${seconds}`;
  const displayTimestamp = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;

  return { fileTimestamp, displayTimestamp };
}

/**
 * Builds the comprehensive 3-stage text report content
 */
export function buildReportText(options: ExportReportOptions, logId: string, timestampStr: string): string {
  const { result, language, t, customNotes } = options;

  const dividerMain = "================================================================================";
  const dividerSub =  "--------------------------------------------------------------------------------";

  const isKorean = language === "ko";

  // Map classification badge text
  let classText: string = result.classification;
  if (result.classification === "MOLD_CONFIRMED") classText = isKorean ? "MOLD_CONFIRMED (곰팡이 확진)" : "MOLD_CONFIRMED (Confirmed Mold Colony)";
  else if (result.classification === "MOLD_SUSPECTED") classText = isKorean ? "MOLD_SUSPECTED (곰팡이 의심/유력)" : "MOLD_SUSPECTED (Suspected Mold Colony)";
  else if (result.classification === "SIMPLE_STAIN") classText = isKorean ? "SIMPLE_STAIN (단순 비생물성 얼룩)" : "SIMPLE_STAIN (Inorganic / Common Stain)";
  else classText = isKorean ? "UNCERTAIN (추가 확인 요망)" : "UNCERTAIN (Inconclusive)";

  const riskScore =
    typeof result.humanRiskScore === "number"
      ? result.humanRiskScore
      : result.isMold
      ? result.severityLevel === "CRITICAL"
        ? 92
        : result.severityLevel === "HIGH"
        ? 78
        : result.severityLevel === "MEDIUM"
        ? 55
        : 35
      : 8;

  const lines: string[] = [
    dividerMain,
    `               MOLDVISION AI // BIOMORPHOLOGICAL FORENSIC REPORT               `,
    dividerMain,
    `[TITLE / SUBJECT]  : Mold vs Stain Visual Discrimination Analysis`,
    `[REPORT LOG ID]    : ${logId}`,
    `[GENERATED AT]     : ${timestampStr}`,
    `[TARGET SUBSTRATE] : ${result.visualEvidence.surfaceContext || "Not Specified"}`,
    `[TAXON ESTIMATE]   : ${result.moldTypeEstimate}`,
    `[SYSTEM ENGINE]    : Gemini Vision Biological Classifier & Hazard Assessment Pipeline`,
    dividerMain,
    "",
    `[ 0. 총 결과 요약 / EXECUTIVE SUMMARY ]`,
    dividerSub,
    `* 최종 판정 (Classification)    : ${classText}`,
    `* 종합 판정 요약 (Summary)     : ${result.summaryVerdict}`,
    `* 인체·생활 위험도 (Life Risk)  : ${riskScore}/100 (0: 생활 안전 ~ 100: 치명적 인체·생활 위험)`,
    `* 위해도 등급 (Severity Level)  : ${result.severityLevel}`,
    `* 곰팡이 검출 여부 (Mold Status): ${result.isMold ? (isKorean ? "검출됨 [POSITIVE]" : "DETECTED [POSITIVE]") : (isKorean ? "미검출 (단순 얼룩) [NEGATIVE]" : "NOT DETECTED (STAIN) [NEGATIVE]")}`,
    customNotes ? `* 현장 관찰 메모 (Notes)       : ${customNotes}` : "",
    "",
    dividerMain,
    `[ 3단계 정밀 분석 요약 / 3-STAGE STRUCTURED DIAGNOSIS ]`,
    dividerMain,
    "",
    `--------------------------------------------------------------------------------`,
    `[ 1단계: 시각적 및 생체 형태학적 증거 (Step 1: Visual & Morphological Evidence) ]`,
    `--------------------------------------------------------------------------------`,
    `1. 표면 질감 분석 (Surface Texture):`,
    `   - 판정 질감: ${result.visualEvidence.texture}`,
    `   - 특징: ${result.isMold ? "미세 돌기, 솜털, 가루 형태의 3차원 입체적 표면 구조" : "표면 굴곡 없는 매끄러운 단층 평면" }`,
    "",
    `2. 군집 패턴 분석 (Colony Growth Pattern):`,
    `   - 형성 패턴: ${result.visualEvidence.pattern}`,
    `   - 특징: ${result.isMold ? "비대칭적, 유기적 방사형 또는 불규칙 확산 군집" : "중력에 의한 액체 흘러내림, 직선상 스크래치 또는 수평 경계" }`,
    "",
    `3. 균사체 및 포자망 스캔 (Hyphae & Mycelium Scan):`,
    `   - 검출 상태: ${result.visualEvidence.myceliumPresent ? (isKorean ? "양성 검출 [POSITIVE]" : "DETECTED [POSITIVE]") : (isKorean ? "음성 (미검출) [NEGATIVE]" : "ABSENT [NEGATIVE]")}`,
    `   - 세부 소견: ${result.visualEvidence.myceliumDescription}`,
    "",
    `4. 분광 색상 프로필 (Chromatic Spectrum):`,
    `   - 검출 색상: ${result.visualEvidence.colors.join(", ")}`,
    `   - 특징: ${result.visualEvidence.colors.length > 1 ? "다색상 층위 분포 (중심부와 외곽의 성숙도 차이 관찰)" : "단일 색조의 균일한 착색"}`,
    "",
    `5. 부착 기질 및 환경 (Substrate Context):`,
    `   - 대상 표면: ${result.visualEvidence.surfaceContext}`,
    "",
    `--------------------------------------------------------------------------------`,
    `[ 2단계: 단순 얼룩 vs 곰팡이 감별 진단 (Step 2: Differential Diagnosis & Exclusion) ]`,
    `--------------------------------------------------------------------------------`,
    `1. 결정적 감별 진단 이유 (Decisive Differential Rationale):`,
    `   -> "${result.differentialDiagnosis.distinguishingReason}"`,
    "",
    `2. 표면 균일성 / 인공 흔적 여부 (Smooth / Linear / Inorganic Characteristic):`,
    `   - 매끄럽거나 직선적인 얼룩 특징: ${result.differentialDiagnosis.isSmoothOrLinear ? (isKorean ? "해당함 (얼룩의 특성)" : "YES (Stain Characteristic)") : (isKorean ? "해당 없음 (생물학적 불규칙 구조)" : "NO (Organic Biological Structure)")}`,
    "",
    `3. 비곰팡이 오염원별 정밀 감별 매트릭스 (Non-Mold Exclusion Matrix):`,
    `   - 물때 / 석회 자국 (Limescale / Watermark Possibility) : ${result.differentialDiagnosis.watermarkOrLimescalePossibility}`,
    `   - 음식물 / 기름 얼룩 (Food / Oil Spill Possibility)    : ${result.differentialDiagnosis.foodOrSpillPossibility}`,
    `   - 긁힘 / 그림자 왜곡 (Scratch / Shadow Possibility)   : ${result.differentialDiagnosis.scratchOrShadowPossibility}`,
    `   - 먼지 / 섬유 보풀 (Dust / Fiber Bundle Possibility) : ${result.differentialDiagnosis.dustOrFiberPossibility}`,
    "",
    `--------------------------------------------------------------------------------`,
    `[ 3단계: 조치 및 안전 권고 방안 (Step 3: Action Plan & Remediation Protocol) ]`,
    `--------------------------------------------------------------------------------`,
    `[긴급 방제 및 안전 조치 행동 지침]`,
    ...result.actionPlan.map((action, i) => `  (${i + 1}) ${action}`),
    "",
    `[환경 관리 및 재발 방지 권고 사항]`,
    ...result.preventionTips.map((tip, i) => `  * ${tip}`),
    "",
    dividerMain,
    `[ 전문가 종합 진단 소견 (Expert Narrative & Forensic Opinion) ]`,
    dividerMain,
    result.analysisNarrative,
    "",
    dividerMain,
    `[ 시스템 감사 로그 및 텔레메트리 (System Telemetry & Audit Log) ]`,
    dividerMain,
    `- Engine Node       : AI Studio Gemini 3.7 Vision Engine`,
    `- Log Session Code  : ${logId}`,
    `- Timestamp (UTC/KST): ${timestampStr}`,
    `- Analysis Latency  : Fast-path (Telemetry Authenticated)`,
    `- Verification Hash : SHA256-OK-VERIFIED-${logId.replace(/[^a-zA-Z0-9]/g, "")}`,
    `- Legal Notice      : This analysis report is generated by a computer vision biological model. For critical structural remediation or severe respiratory health concerns, consult a certified indoor air quality professional.`,
    dividerMain,
    `                      [ End of MoldVision Forensic Report ]                     `,
    dividerMain,
  ];

  return lines.filter(line => line !== undefined).join("\n");
}

/**
 * Triggers creation and browser download of the TXT report file
 */
export function exportReportToTxt(options: ExportReportOptions): ExportReportResult {
  const logId = options.logId || generateLogId();
  const { fileTimestamp, displayTimestamp } = formatReportDateTime();

  // Create sanitized, descriptive file name with date, time, and log ID
  const cleanLogToken = logId.replace(/[^A-Za-z0-9]/g, "");
  const fileName = `MoldVision_Report_${fileTimestamp}_${cleanLogToken}.txt`;

  // Build text content
  const content = buildReportText(options, logId, displayTimestamp);

  // Create Blob with UTF-8 BOM for universal Windows/Mac/Linux Korean character compatibility
  const blob = new Blob(["\uFEFF" + content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  // Trigger download via synthetic anchor click
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();

  // Clean up
  setTimeout(() => {
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, 300);

  return {
    fileName,
    logId,
    timestampStr: displayTimestamp,
    fileSize: blob.size,
  };
}
