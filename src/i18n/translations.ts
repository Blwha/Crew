export type SupportedLanguage = "ko" | "en" | "zh" | "ja" | "ru" | "es" | "de" | "fr";

export interface LanguageOption {
  code: SupportedLanguage;
  label: string;
  nativeLabel: string;
  flag: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: "ko", label: "Korean", nativeLabel: "한국어", flag: "🇰🇷" },
  { code: "en", label: "English", nativeLabel: "English", flag: "🇺🇸" },
  { code: "zh", label: "Chinese", nativeLabel: "简体中文", flag: "🇨🇳" },
  { code: "ja", label: "Japanese", nativeLabel: "日本語", flag: "🇯🇵" },
  { code: "ru", label: "Russian", nativeLabel: "Русский", flag: "🇷🇺" },
  { code: "es", label: "Spanish", nativeLabel: "Español", flag: "🇪🇸" },
  { code: "de", label: "German", nativeLabel: "Deutsch", flag: "🇩🇪" },
  { code: "fr", label: "French", nativeLabel: "Français", flag: "🇫🇷" },
];

export interface TranslationDict {
  // Header
  appTitle: string;
  systemActive: string;
  secureLink: string;
  node: string;
  latency: string;
  criteriaGuideBtn: string;
  microbeHeaderBtn: string;
  engineBadge: string;
  languageSelect: string;
  deviceMobileBadge: string;
  deviceTabletBadge: string;
  deviceDesktopBadge: string;
  deviceOptimizedSub: string;
  nativeCameraBtn: string;
  imageOptimizedBadge: string;

  // Banner
  telemetryOnline: string;
  mainHeadline: string;
  mainSubhead: string;
  step1Header: string;
  step1Sub: string;
  step2Header: string;
  step2Sub: string;
  step3Header: string;
  step3Sub: string;

  // Uploader
  opticalInputTitle: string;
  opticalInputSub: string;
  dropzoneTitle: string;
  dropzoneSub: string;
  selectFileBtn: string;
  cameraBtn: string;
  captureBtn: string;
  alignReticle: string;
  opticalInputReady: string;
  presetSampleBadge: string;
  magBtn: string;
  resetBtn: string;
  notesLabel: string;
  optionalBadge: string;
  notesPlaceholder: string;
  reanalyzeBtn: string;
  scanningBtn: string;
  calibrationSamplesTitle: string;
  calibrationSamplesSub: string;
  moldTag: string;
  stainTag: string;
  cameraAccessError: string;
  imageOnlyAlert: string;

  // Inspection Cache / History
  historyTitle: string;
  historyPurge: string;
  riskHistoryLabel: string;

  // Loading States
  loadingStageInitial: string;
  loadingStage1: string;
  loadingStage2: string;
  loadingStage3: string;
  loadingPipelineTitle: string;
  loadingChecking1: string;
  loadingChecking2: string;
  loadingChecking3: string;

  // Error State
  analysisErrorTitle: string;
  retryBtn: string;

  // Standby State
  standbyTitle: string;
  standbySub: string;
  standbyStep1Title: string;
  standbyStep1Desc: string;
  standbyStep2Title: string;
  standbyStep2Desc: string;
  standbyStep3Title: string;
  standbyStep3Desc: string;

  // Analysis Report
  reportTitle: string;
  microbeGuideBtn: string;
  inspectMicrobeBtn: string;
  exportTxtBtn: string;
  exportTxtDone: string;
  exportSuccessToast: string;
  copySummaryBtn: string;
  copiedBtn: string;
  printBtn: string;
  taxonEstimateLabel: string;
  substrateLabel: string;
  riskGaugeLabel: string;
  riskTierSafe: string;
  riskTierLow: string;
  riskTierModerate: string;
  riskTierHigh: string;
  riskTierCritical: string;
  moldDetectedStatus: string;
  stainDetectedStatus: string;
  actionRequiredMold: string;
  actionSuspectedMold: string;
  actionCleanStain: string;
  actionInconclusive: string;

  verdictMoldConfirmed: string;
  verdictMoldSuspected: string;
  verdictSimpleStain: string;
  verdictInconclusive: string;

  severityCritical: string;
  severityHigh: string;
  severityMedium: string;
  severityLow: string;
  severityNominal: string;

  step01Title: string;
  step01Sub: string;
  surfaceTextureLabel: string;
  colonyPatternLabel: string;
  hyphaeScanLabel: string;
  hyphaePositive: string;
  hyphaeNegative: string;
  chromaticProfileLabel: string;

  step02Title: string;
  step02Sub: string;
  decisiveRationaleLabel: string;
  smoothLinearLabel: string;
  trueStain: string;
  falseOrganic: string;
  limescaleLabel: string;
  foodSpillLabel: string;
  scratchLabel: string;
  dustLintLabel: string;

  expertNarrativeTitle: string;
  remediationProtocolTitle: string;
  environmentalControlTitle: string;

  // Expert Chat
  chatTitle: string;
  chatSub: string;
  frequentInquiriesTitle: string;
  chatWelcome: string;
  chatPlaceholder: string;
  sendBtn: string;
  generatingConsult: string;
  suggestedQ1: string;
  suggestedQ2: string;
  suggestedQ3: string;
  suggestedQ4: string;

  // Criteria Modal
  criteriaModalTitle: string;
  criteriaModalSub: string;
  criteria01Title: string;
  criteria01Desc: string;
  criteria01Item1Title: string;
  criteria01Item1Desc: string;
  criteria01Item2Title: string;
  criteria01Item2Desc: string;
  criteria01Item3Title: string;
  criteria01Item3Desc: string;
  criteria02Title: string;
  criteria02Desc: string;
  criteria03Title: string;
  criteria03Desc: string;
  criteria03Item1Title: string;
  criteria03Item1Desc: string;
  criteria03Item2Title: string;
  criteria03Item2Desc: string;
  criteria03Item3Title: string;
  criteria03Item3Desc: string;
  criteria03Item4Title: string;
  criteria03Item4Desc: string;
  criteria03Note: string;
  modalCloseBtn: string;

  // Footer
  footerCopyright: string;
  footerProtocolBtn: string;
}

export const TRANSLATIONS: Record<SupportedLanguage, TranslationDict> = {
  ko: {
    appTitle: "MycoScan Vision AI",
    systemActive: "시스템 상태: 분석 활성화",
    secureLink: "보안 연결: 256-BIT",
    node: "노드: KR-SEO-09",
    latency: "지연시간: 14ms",
    criteriaGuideBtn: "판정 기준 안내",
    microbeHeaderBtn: "미생물 도감",
    engineBadge: "엔진:",
    languageSelect: "언어 설정",
    deviceMobileBadge: "모바일 최적화 모드",
    deviceTabletBadge: "태블릿 최적화 모드",
    deviceDesktopBadge: "데스크톱 프로 모드",
    deviceOptimizedSub: "저전력 리소스 최적화 및 뷰포트 맞춤형",
    nativeCameraBtn: "초고속 카메라 촬영",
    imageOptimizedBadge: "이미지 경량화 압축 완료",

    telemetryOnline: "VISION_AI_SPECTROMETRIC_CORE // 온라인",
    mainHeadline: "곰팡이 VS 단순 얼룩 정밀 감별 시스템",
    mainSubhead: "오염물의 형태·균사체 질감·다색상을 정밀 분석하고 물때·음식물·스크래치와 대조하여 곰팡이 유무와 인체·일상생활 위험도(0~100)를 과학적으로 산출합니다.",
    step1Header: "1. 질감/균사체",
    step1Sub: "포자 솜털·원형군집",
    step2Header: "2. 오진 배제",
    step2Sub: "물때·먼지·스크래치",
    step3Header: "3. 생활 위험도",
    step3Sub: "인체·생활 위해 지수",

    opticalInputTitle: "광학 검사 입력 텔레메트리",
    opticalInputSub: "카메라 / 파일 업로드 / 샘플",
    dropzoneTitle: "검사할 오염 부위 이미지를 여기에 드롭하세요",
    dropzoneSub: "고해상도 접사 사진 (JPG, PNG, WebP) 지원",
    selectFileBtn: "파일 선택",
    cameraBtn: "실시간 카메라",
    captureBtn: "촬영 및 정밀 분석",
    alignReticle: "광학 조준선 중앙에 오염물을 맞추세요",
    opticalInputReady: "광학 입력 수신 완료",
    presetSampleBadge: "교정 샘플",
    magBtn: "확대",
    resetBtn: "재설정",
    notesLabel: "추가 관찰 메모 / 주변 환경 상황",
    optionalBadge: "선택 사항",
    notesPlaceholder: "예: 욕실 실리콘 부위 / 마른 천으로 문질러도 닦이지 않음...",
    reanalyzeBtn: "재분석 실행",
    scanningBtn: "정밀 스캐닝 중...",
    calibrationSamplesTitle: "교정 기준 샘플 (원클릭 테스트)",
    calibrationSamplesSub: "곰팡이 vs 단순 얼룩 표준 데이터셋",
    moldTag: "곰팡이",
    stainTag: "얼룩",
    cameraAccessError: "카메라 접근 권한이 없거나 지원되지 않는 브라우저 환경입니다.",
    imageOnlyAlert: "이미지 파일만 업로드할 수 있습니다.",

    historyTitle: "검사 캐시 기록",
    historyPurge: "기록 삭제",
    riskHistoryLabel: "생활 위험도",

    loadingStageInitial: "표면 질감 및 균사체 매트릭스 스캐닝 중...",
    loadingStage1: "1단계: 표면 미세 질감, 균사체(Hyphae) 및 불규칙 군집 스캔 중...",
    loadingStage2: "2단계: 물때, 음식물 얼룩, 긁힌 자국, 그림자 등 단순 얼룩 비교 검증 중...",
    loadingStage3: "3단계: 인체 건강 및 일상생활 위험도(0~100) 정밀 평가 중...",
    loadingPipelineTitle: "생체 분광 분석 파이프라인 가동 중",
    loadingChecking1: "방사형 균사체 필라멘트 및 포자 검출 중",
    loadingChecking2: "물때 메니스커스 및 표면 스크래치 대조",
    loadingChecking3: "인체 호흡기·피부 위해성 및 생활 환경 위험도 산출",

    analysisErrorTitle: "분석 파이프라인 실행 오류",
    retryBtn: "분석 다시 시도",

    standbyTitle: "시스템 대기 // 광학 데이터 수집 준비 완료",
    standbySub: "좌측에서 오염 부위 사진을 업로드하거나 원클릭 교정 샘플을 선택하면 비전 AI가 실시간 정밀 감별을 즉시 시작합니다.",
    standbyStep1Title: "01. 형태 및 질감",
    standbyStep1Desc: "포자 솜털 질감, 불규칙 군집, 다색상 층위 분석",
    standbyStep2Title: "02. 오진 배제 검증",
    standbyStep2Desc: "물때 메니스커스, 긁힘, 그림자, 섬유 먼지 배제",
    standbyStep3Title: "03. 인체·생활 위험도",
    standbyStep3Desc: "0~100 인체·생활 위험도 지수 및 화학적 제거 프로토콜",

    reportTitle: "생체 형태학적 정밀 분석 리포트",
    microbeGuideBtn: "오염원·균종 도감",
    inspectMicrobeBtn: "균종 상세 도감",
    exportTxtBtn: "리포트 내보내기 (.txt)",
    exportTxtDone: "내보내기 완료",
    exportSuccessToast: "TXT 리포트 파일 생성 및 내보내기 완료",
    copySummaryBtn: "요약 복사",
    copiedBtn: "복사 완료",
    printBtn: "인쇄",
    taxonEstimateLabel: "추정 균종:",
    substrateLabel: "표면 기질:",
    riskGaugeLabel: "인체·생활 위험도",
    riskTierSafe: "인체 무해 · 생활 안전",
    riskTierLow: "경미한 위생 주의",
    riskTierModerate: "생활·호흡기 주의 필요",
    riskTierHigh: "인체·생활 고위험 (노출 자제)",
    riskTierCritical: "즉각적 건강·생활 위협 (긴급 조치)",
    moldDetectedStatus: "곰팡이 검출됨",
    stainDetectedStatus: "단순 얼룩 판정",
    actionRequiredMold: "조치: 즉각적인 살균 방제 및 격리 요망",
    actionSuspectedMold: "조치: 살균 소독 및 정밀 관찰 권장",
    actionCleanStain: "조치: 일반 표면 세정제로 세척 가능",
    actionInconclusive: "조치: 추가 확대 스캔 또는 재촬영 권장",

    verdictMoldConfirmed: "곰팡이 확정 (MOLD_CONFIRMED)",
    verdictMoldSuspected: "곰팡이 유력 / 의심 (MOLD_SUSPECTED)",
    verdictSimpleStain: "단순 얼룩 / 비곰팡이 (SIMPLE_STAIN)",
    verdictInconclusive: "판별 주의 / 추가 확인 필요",

    severityCritical: "위험도: 심각 (CRITICAL)",
    severityHigh: "위험도: 높음 (HIGH)",
    severityMedium: "위험도: 보통 (MEDIUM)",
    severityLow: "위험도: 경미 (LOW)",
    severityNominal: "위험도: 안전 (NOMINAL)",

    step01Title: "생체 형태학적 증거 (MORPHOLOGY)",
    step01Sub: "미세 구조 분석",
    surfaceTextureLabel: "표면 미세 질감",
    colonyPatternLabel: "군집 발생 패턴",
    hyphaeScanLabel: "거미줄 균사체 (HYPHAE) 검출:",
    hyphaePositive: "양성 (검출됨)",
    hyphaeNegative: "음성 (미검출)",
    chromaticProfileLabel: "식별된 복합 색상 스펙트럼:",

    step02Title: "단순 얼룩 비교 검증 (DIFFERENTIAL)",
    step02Sub: "오진 배제 검증",
    decisiveRationaleLabel: "감별 결정적 핵심 논거:",
    smoothLinearLabel: "매끄러운 단일 선형/얼룩 패턴인가?",
    trueStain: "예 (얼룩 특성)",
    falseOrganic: "아니오 (생물학적 특성)",
    limescaleLabel: "물때 / 석회 자국:",
    foodSpillLabel: "음식물 / 유기물 튐:",
    scratchLabel: "스크래치 / 그림자 왜곡:",
    dustLintLabel: "먼지 뭉치 / 섬유 보풀:",

    expertNarrativeTitle: "비전 AI 전문가 종합 분석 소견서",
    remediationProtocolTitle: "단계별 화학 방제 및 제거 프로토콜",
    environmentalControlTitle: "재발 방지 및 실내 환경 제어 요령",

    chatTitle: "비전 AI 전문가 1:1 실시간 상담실",
    chatSub: "분석된 이미지를 바탕으로 맞춤형 심층 조언을 제공합니다",
    frequentInquiriesTitle: "자주 묻는 질문:",
    chatWelcome: "비전 AI 전문가 상담실에 오신 것을 환영합니다. 이전 판정에 대해 궁금한 점이나 화학 약품 희석 비율, 건식/습식 제거 방법 등에 대해 무엇이든 질문하세요.",
    chatPlaceholder: "제거 약품, 독성 위험, 환기 요령 등에 대해 질문하세요...",
    sendBtn: "전송",
    generatingConsult: "전문가 소견 생성 중...",
    suggestedQ1: "락스나 살균 소독제로 완전히 박멸 가능한가요?",
    suggestedQ2: "호흡기나 피부 건강에 얼마나 위험한가요?",
    suggestedQ3: "벽지 안쪽 석고보드까지 균사체가 침투했을까요?",
    suggestedQ4: "재발을 막기 위해 유지해야 할 권장 습도는 몇 %인가요?",

    criteriaModalTitle: "비전 AI 곰팡이 감별 엄격 기준 프로토콜",
    criteriaModalSub: "오진 방지를 위한 3단계 정밀 검증 알고리즘",
    criteria01Title: "01 // 형태 및 생장 패턴 규격",
    criteria01Desc: "곰팡이는 무생물성 단순 착색과 달리 뚜렷한 생물학적 생장 및 형태 형성 특성을 보입니다.",
    criteria01Item1Title: "01. 불규칙 원형 군집",
    criteria01Item1Desc: "중심부에서 바깥으로 방사형으로 퍼져나가는 도트 및 클러스터 노드",
    criteria01Item2Title: "02. 거미줄 균사체 (Hyphae)",
    criteria01Item2Desc: "미세 틈새를 따라 뻗어나가는 필라멘트 및 방사형 가지 구조",
    criteria01Item3Title: "03. 솜털/포자 입체 질감",
    criteria01Item3Desc: "평면이 아닌 미세 포자가 돋아난 3차원 벨벳 질감",
    criteria02Title: "02 // 색상 복합도 분포",
    criteria02Desc: "단일 균일 색상이 아닌 흑색, 청회색, 녹색, 백색, 황갈색 등이 층위별로 혼합되어 나타납니다.",
    criteria03Title: "03 // 단순 얼룩 배제 원칙 (오진 방지)",
    criteria03Desc: "AI는 오진을 방지하기 위해 다음 대조군 항목들과 엄격하게 비교 검증합니다:",
    criteria03Item1Title: "물때 / 석회 자국",
    criteria03Item1Desc: "수분 증발에 따른 매끄러운 단일 메니스커스 윤곽선",
    criteria03Item2Title: "음식물 / 액체 얼룩",
    criteria03Item2Desc: "단일 튐 자국 및 평면적 비포자성 표면",
    criteria03Item3Title: "긁힘 / 스크래치",
    criteria03Item3Desc: "기계적 마모 및 날카로운 기하학적 파임",
    criteria03Item4Title: "그림자 / 먼지 보풀",
    criteria03Item4Desc: "광원 각도에 따른 그라데이션 및 단순 정전기성 섬유 뭉치",
    criteria03Note: "* 표면 질감이 매끄럽거나 단일 색상의 균일한 선형 자국은 단순 얼룩으로 확정 배제됩니다.",
    modalCloseBtn: "확인 및 닫기",

    footerCopyright: "MycoScan Vision AI // 법의학적 오염물 감별 플랫폼 © 2026",
    footerProtocolBtn: "과학적 감별 프로토콜 가이드라인 보기",
  },
  en: {
    appTitle: "MycoScan Vision AI",
    systemActive: "SYSTEM STATE: ANALYSIS_ACTIVE",
    secureLink: "SECURE_LINK: 256-BIT",
    node: "NODE: US-VA-02",
    latency: "LATENCY: 18ms",
    criteriaGuideBtn: "CRITERIA GUIDE",
    microbeHeaderBtn: "Microbe Guide",
    engineBadge: "ENGINE:",
    languageSelect: "Language",
    deviceMobileBadge: "Mobile Optimized",
    deviceTabletBadge: "Tablet Mode",
    deviceDesktopBadge: "Desktop Pro Mode",
    deviceOptimizedSub: "Low-power resource optimization & adaptive layout",
    nativeCameraBtn: "Quick Camera Capture",
    imageOptimizedBadge: "Image compressed & optimized",

    telemetryOnline: "VISION_AI_SPECTROMETRIC_CORE // ONLINE",
    mainHeadline: "Bio-Organic Mold vs Inorganic Stain Discriminator",
    mainSubhead: "Rigorous multi-stage vision AI discrimination inspecting irregular circular colonies, mycelium hyphae networks, chromatic dispersion, and evaluating human health and daily living risks (0-100).",
    step1Header: "1. Texture / Hyphae",
    step1Sub: "Velvet Spore Mesh",
    step2Header: "2. Exclusion",
    step2Sub: "Stain & Scratch",
    step3Header: "3. Life Risk Gauge",
    step3Sub: "0-100 Health & Life Risk",

    opticalInputTitle: "Optical Input Telemetry",
    opticalInputSub: "Camera / Upload / Calibration Samples",
    dropzoneTitle: "Drop Inspection Target Image Here",
    dropzoneSub: "Supports JPG, PNG, WebP high-resolution microscopy or photography.",
    selectFileBtn: "Select File",
    cameraBtn: "Optical Camera",
    captureBtn: "Capture & Analyze",
    alignReticle: "Align Target to Optical Reticle",
    opticalInputReady: "Optical Input Ready",
    presetSampleBadge: "Preset Sample",
    magBtn: "Mag",
    resetBtn: "Reset",
    notesLabel: "Additional Context / Observation Notes",
    optionalBadge: "Optional",
    notesPlaceholder: "e.g., Bathroom sealant / Does not wipe off with dry cloth...",
    reanalyzeBtn: "Re-Analyze",
    scanningBtn: "Scanning...",
    calibrationSamplesTitle: "Calibration Samples (One-Click)",
    calibrationSamplesSub: "Standardized Mold vs Simple Stain Presets",
    moldTag: "MOLD",
    stainTag: "STAIN",
    cameraAccessError: "Camera permission denied or unsupported browser environment.",
    imageOnlyAlert: "Only image files can be uploaded.",

    historyTitle: "Inspection Cache",
    historyPurge: "Purge",
    riskHistoryLabel: "Life Risk",

    loadingStageInitial: "Scanning surface texture & hyphae matrix...",
    loadingStage1: "Stage 1: Extracting morphological texture & hyphae...",
    loadingStage2: "Stage 2: Differential exclusion (watermark / food / scratch)...",
    loadingStage3: "Stage 3: Evaluating human health & daily life risk (0-100)...",
    loadingPipelineTitle: "Bio-Spectrometric Pipeline in Execution",
    loadingChecking1: "Checking radial mycelium filaments & spores",
    loadingChecking2: "Differentiating watermark & dust contrast",
    loadingChecking3: "Computing human health & living space hazard index (0-100)",

    analysisErrorTitle: "Analysis Execution Error",
    retryBtn: "Retry Analysis",

    standbyTitle: "System Standby // Ready for Optical Acquisition",
    standbySub: "Upload a macro photo of the contaminated surface or select one of the calibration samples on the left to trigger real-time AI bio-verification.",
    standbyStep1Title: "01. Morphology",
    standbyStep1Desc: "Spore matting, irregular colonies, chromatic spectrum",
    standbyStep2Title: "02. Exclusion",
    standbyStep2Desc: "Watermark meniscus, scratches, shadows, lint bundles",
    standbyStep3Title: "03. Life Hazard",
    standbyStep3Desc: "0-100 Human & living risk score and safe remediation steps",

    reportTitle: "Bio-Morphological Analysis Report",
    microbeGuideBtn: "Microbe & Stain Guide",
    inspectMicrobeBtn: "Species Info",
    exportTxtBtn: "Export Report (.txt)",
    exportTxtDone: "Exported",
    exportSuccessToast: "TXT Forensic Report Generated & Downloaded",
    copySummaryBtn: "Copy Summary",
    copiedBtn: "Copied",
    printBtn: "Print",
    taxonEstimateLabel: "Taxon Estimate:",
    substrateLabel: "Substrate:",
    riskGaugeLabel: "Health & Life Risk",
    riskTierSafe: "Safe for Health & Living",
    riskTierLow: "Low Hygiene Caution",
    riskTierModerate: "Moderate Living & Respiratory Risk",
    riskTierHigh: "High Health & Home Hazard",
    riskTierCritical: "Critical Health & Living Danger",
    moldDetectedStatus: "Mold Detected",
    stainDetectedStatus: "Stain Detected",
    actionRequiredMold: "Action: Immediate removal & isolation required",
    actionSuspectedMold: "Action: Sterilization & isolation recommended",
    actionCleanStain: "Action: Standard surface cleaning adequate",
    actionInconclusive: "Action: Additional rescan or magnification recommended",

    verdictMoldConfirmed: "Mold Confirmed (MOLD_CONFIRMED)",
    verdictMoldSuspected: "Mold Suspected (MOLD_SUSPECTED)",
    verdictSimpleStain: "Simple Stain (SIMPLE_STAIN)",
    verdictInconclusive: "Inconclusive Check",

    severityCritical: "Severity: Critical",
    severityHigh: "Severity: High",
    severityMedium: "Severity: Medium",
    severityLow: "Severity: Low",
    severityNominal: "Severity: Nominal",

    step01Title: "Morphological Evidence",
    step01Sub: "Micro-Structure",
    surfaceTextureLabel: "Surface Texture",
    colonyPatternLabel: "Colony Pattern",
    hyphaeScanLabel: "Hyphae Filament Scan:",
    hyphaePositive: "Positive (Detected)",
    hyphaeNegative: "Negative (Absent)",
    chromaticProfileLabel: "Chromatic Spectrum Profile:",

    step02Title: "Differential Exclusion",
    step02Sub: "Stain Comparison",
    decisiveRationaleLabel: "Decisive Differential Rationale:",
    smoothLinearLabel: "Smooth / Linear Profile?",
    trueStain: "True (Stain)",
    falseOrganic: "False (Organic)",
    limescaleLabel: "Limescale / Watermark:",
    foodSpillLabel: "Food / Organic Spill:",
    scratchLabel: "Scratch / Shadow Artifact:",
    dustLintLabel: "Dust / Lint Bundle:",

    expertNarrativeTitle: "Expert Consultant Opinion Narrative",
    remediationProtocolTitle: "Remediation Action Protocol",
    environmentalControlTitle: "Environmental Control Protocol",

    chatTitle: "Interactive Vision AI Consultant",
    chatSub: "Real-time follow-up inquiry based on current analysis",
    frequentInquiriesTitle: "Frequent Inquiries:",
    chatWelcome: "Vision AI Consultant ready. Ask any questions regarding safe eradication protocols, chemical dilution rates, or structural containment.",
    chatPlaceholder: "Ask a technical or remediation question...",
    sendBtn: "Send",
    generatingConsult: "Generating Opinion...",
    suggestedQ1: "What chemical agent (bleach/fungicide) is most effective?",
    suggestedQ2: "Does this pose immediate inhalation toxicity risks?",
    suggestedQ3: "Could mycelium have penetrated the drywall substrate?",
    suggestedQ4: "What preventive humidity threshold is recommended?",

    criteriaModalTitle: "Vision AI Rigorous Diagnostic Protocol",
    criteriaModalSub: "3-Stage Bio-Verification & Differential Exclusion",
    criteria01Title: "01 // Morphology & Growth Pattern",
    criteria01Desc: "Unlike flat inorganic stains, fungal mycelium exhibits distinctive biological morphogenesis.",
    criteria01Item1Title: "01. Irregular Colonies",
    criteria01Item1Desc: "Centrifugal outward dispersion dots and clustered nodes",
    criteria01Item2Title: "02. Hyphae Filaments",
    criteria01Item2Desc: "Microscopic web-like branching structures along porous cracks",
    criteria01Item3Title: "03. Velvety Texture",
    criteria01Item3Desc: "Three-dimensional fuzzy surface spore matting",
    criteria02Title: "02 // Chromatic Spectrum Distribution",
    criteria02Desc: "Mold clusters exhibit heterogeneous chromatic layering consisting of Black, Blue-Grey, Green, White, and Ochre/Brown.",
    criteria03Title: "03 // Differential Exclusion Rule (False-Positive Prevention)",
    criteria03Desc: "The AI applies strict differential criteria to eliminate false positives:",
    criteria03Item1Title: "Watermark / Limescale",
    criteria03Item1Desc: "Smooth meniscus evaporate contour, single linear fringe",
    criteria03Item2Title: "Food / Liquid Spill",
    criteria03Item2Desc: "Monochromatic splash perimeter, flat non-spore surface",
    criteria03Item3Title: "Scratch / Scuff",
    criteria03Item3Desc: "Mechanical surface abrasion and sharp geometric indentation",
    criteria03Item4Title: "Shadow / Dust Lint",
    criteria03Item4Desc: "Specular lighting gradient artifact & loose static fiber tufts",
    criteria03Note: "* Surfaces with smooth specular sheen or linear uniform markings are definitively classified as NON-MOLD STAINS.",
    modalCloseBtn: "Confirm & Dismiss",

    footerCopyright: "MycoScan Vision AI // Forensic Platform © 2026",
    footerProtocolBtn: "View Rigorous Scientific Protocol",
  },
  zh: {
    appTitle: "MycoScan 视觉 AI",
    systemActive: "系统状态: 分析已激活",
    secureLink: "安全链接: 256位加密",
    node: "节点: CN-HK-04",
    latency: "延迟: 16ms",
    criteriaGuideBtn: "鉴别标准指南",
    microbeHeaderBtn: "微生态图鉴",
    engineBadge: "引擎:",
    languageSelect: "语言设置",
    deviceMobileBadge: "移动端优化模式",
    deviceTabletBadge: "平板优化模式",
    deviceDesktopBadge: "桌面专业模式",
    deviceOptimizedSub: "低功耗资源优化与自适应布局",
    nativeCameraBtn: "即时相机拍照",
    imageOptimizedBadge: "图像轻量化压缩完成",

    telemetryOnline: "VISION_AI_SPECTROMETRIC_CORE // 在线",
    mainHeadline: "霉菌与普通污渍高精度视觉鉴别系统",
    mainSubhead: "精准分析污染物的微观形态、菌丝体绒毛质感与多色混杂光谱，并与水垢、油渍、刮痕及阴影对照，科学评估对人体健康与日常生活的危害指数(0~100)。",
    step1Header: "1. 质感/菌丝体",
    step1Sub: "孢子绒毛·不规则菌落",
    step2Header: "2. 排除误诊",
    step2Sub: "水渍·灰尘·划痕",
    step3Header: "3. 生活危害评估",
    step3Sub: "0~100 健康与生活风险",

    opticalInputTitle: "光学遥测输入",
    opticalInputSub: "实时相机 / 文件上传 / 校准预设",
    dropzoneTitle: "拖放待检测区域图像至此处",
    dropzoneSub: "支持 JPG、PNG、WebP 高清微距或现场照片",
    selectFileBtn: "选择文件",
    cameraBtn: "实时相机",
    captureBtn: "拍照并精确分析",
    alignReticle: "请将污染区域对准光学十字瞄准线中心",
    opticalInputReady: "光学数据就绪",
    presetSampleBadge: "校准样本",
    magBtn: "放大",
    resetBtn: "重置",
    notesLabel: "环境补充观察备注 / 现场背景",
    optionalBadge: "可选",
    notesPlaceholder: "例如：浴室硅胶接缝处 / 干抹布无法擦除...",
    reanalyzeBtn: "重新分析",
    scanningBtn: "精准扫描中...",
    calibrationSamplesTitle: "校准参考样本 (一键测试)",
    calibrationSamplesSub: "霉菌菌落与普通污渍标准对比数据集",
    moldTag: "霉菌",
    stainTag: "污渍",
    cameraAccessError: "未获得相机权限或浏览器环境不支持。",
    imageOnlyAlert: "仅支持上传图片文件。",

    historyTitle: "检测缓存记录",
    historyPurge: "清空",
    riskHistoryLabel: "生活风险",

    loadingStageInitial: "正在扫描表面质地与菌丝体网络...",
    loadingStage1: "第1阶段: 提取生物形态学微观质感与菌丝网络...",
    loadingStage2: "第2阶段: 差异性排除 (水渍/食物/划痕/阴影)...",
    loadingStage3: "第3阶段: 评估人体健康与日常生活危害指数(0~100)...",
    loadingPipelineTitle: "生物光谱分析流水线正在运行",
    loadingChecking1: "检测放射状菌丝纤维与孢子绒毛",
    loadingChecking2: "比对水渍弯月面与表面物理磨损",
    loadingChecking3: "计算人体健康危害及生活环境风险指数",

    analysisErrorTitle: "分析执行发生错误",
    retryBtn: "重试分析",

    standbyTitle: "系统待机中 // 已就绪光学采集",
    standbySub: "在左侧上传污染区域照片或点击校准样本，视觉 AI 将立即启动多阶段实时鉴别诊断。",
    standbyStep1Title: "01. 形态学检验",
    standbyStep1Desc: "孢子微绒毛、不规则离心菌落、多色相分层",
    standbyStep2Title: "02. 差异对照排除",
    standbyStep2Desc: "排除水垢边缘、食物油污、机械刮伤、织物尘絮",
    standbyStep3Title: "03. 健康与生活风险",
    standbyStep3Desc: "0~100 人体与生活危害评分及针对性安全消杀方案",

    reportTitle: "生物形态学高精度分析报告",
    microbeGuideBtn: "菌种与污渍图鉴",
    inspectMicrobeBtn: "菌种详情",
    exportTxtBtn: "导出分析报告 (.txt)",
    exportTxtDone: "已导出",
    exportSuccessToast: "TXT 分析报告已生成并下载",
    copySummaryBtn: "复制摘要",
    copiedBtn: "已复制",
    printBtn: "打印",
    taxonEstimateLabel: "推测菌种:",
    substrateLabel: "附着基质:",
    riskGaugeLabel: "人体·生活风险",
    riskTierSafe: "对人体无害 · 居家安全",
    riskTierLow: "轻微卫生注意事项",
    riskTierModerate: "呼吸与居住环境注意",
    riskTierHigh: "人体与居家高风险",
    riskTierCritical: "严重健康与生活威胁",
    moldDetectedStatus: "已检出霉菌",
    stainDetectedStatus: "确认为普通污渍",
    actionRequiredMold: "处置: 须立即进行专业消杀防霉并隔离",
    actionSuspectedMold: "处置: 建议杀菌消毒并密切观察扩散",
    actionCleanStain: "处置: 使用普通表面清洁剂即可清除",
    actionInconclusive: "处置: 建议进一步放大或补充多角度重新拍摄",

    verdictMoldConfirmed: "霉菌确诊 (MOLD_CONFIRMED)",
    verdictMoldSuspected: "疑似/高度可能为霉菌 (MOLD_SUSPECTED)",
    verdictSimpleStain: "普通污渍/非霉菌 (SIMPLE_STAIN)",
    verdictInconclusive: "结果不确定/需进一步复查",

    severityCritical: "危险等级: 极危 (CRITICAL)",
    severityHigh: "危险等级: 高危 (HIGH)",
    severityMedium: "危险等级: 中度 (MEDIUM)",
    severityLow: "危险等级: 轻微 (LOW)",
    severityNominal: "危险等级: 安全 (NOMINAL)",

    step01Title: "生物形态学证据 (MORPHOLOGY)",
    step01Sub: "微观结构检测",
    surfaceTextureLabel: "表面微观质感",
    colonyPatternLabel: "菌落形态分布",
    hyphaeScanLabel: "蛛网状菌丝体 (HYPHAE) 扫描:",
    hyphaePositive: "阳性 (已检出)",
    hyphaeNegative: "阴性 (未检出)",
    chromaticProfileLabel: "已识别的复合格色谱分布:",

    step02Title: "污渍差异排除对比 (DIFFERENTIAL)",
    step02Sub: "防误诊严格对照",
    decisiveRationaleLabel: "关键性鉴别结论依据:",
    smoothLinearLabel: "是否为平滑单线/均匀污斑特征?",
    trueStain: "是 (污渍特征)",
    falseOrganic: "否 (生物特征)",
    limescaleLabel: "水垢 / 钙化残留:",
    foodSpillLabel: "食物 / 油脂飞溅:",
    scratchLabel: "物理划痕 / 阴影畸变:",
    dustLintLabel: "粉尘团 / 纤维毛絮:",

    expertNarrativeTitle: "视觉 AI 专家综合诊断意见书",
    remediationProtocolTitle: "阶段性化学消杀与清除流程",
    environmentalControlTitle: "防复发与环境湿度控制要领",

    chatTitle: "视觉 AI 专家 1:1 在线咨询终端",
    chatSub: "基于当前检测图像提供深度技术指导与解决方案",
    frequentInquiriesTitle: "常见咨询问题:",
    chatWelcome: "AI 专家顾问已就绪。欢迎咨询关于消杀试剂配比、湿法/干法清理流程或基底渗透防护等任何问题。",
    chatPlaceholder: "输入关于消杀药物、毒性防护或防复发方案的问题...",
    sendBtn: "发送",
    generatingConsult: "正在生成专家意见...",
    suggestedQ1: "使用 84 消毒液或除霉啫喱能彻底根除吗？",
    suggestedQ2: "该类霉菌对呼吸道和皮肤健康有多大危害？",
    suggestedQ3: "菌丝体是否可能已经侵入墙体或石膏板内部？",
    suggestedQ4: "为防止复发，室内建议维持的相对湿度是多少？",

    criteriaModalTitle: "视觉 AI 霉菌严谨鉴别诊断规程",
    criteriaModalSub: "防误诊三阶生物验证与差异排除算法",
    criteria01Title: "01 // 形态与生长模式规范",
    criteria01Desc: "与无机平面着色不同，霉菌菌丝体表现出清晰的生物发育形态。",
    criteria01Item1Title: "01. 不规则菌落群",
    criteria01Item1Desc: "由中心向外呈离心辐射状扩散的微斑点与菌簇节点",
    criteria01Item2Title: "02. 蛛网菌丝体 (Hyphae)",
    criteria01Item2Desc: "沿微观多孔缝隙延伸的丝状细微分支网络",
    criteria01Item3Title: "03. 绒毛立体质感",
    criteria01Item3Desc: "非光滑平面，呈现三维微观孢子绒毛覆盖",
    criteria02Title: "02 // 复合光谱分布特征",
    criteria02Desc: "霉菌斑块常由黑色、蓝灰色、绿色、白色及黄褐色多层混杂呈现。",
    criteria03Title: "03 // 普通污渍排除准则 (防误诊原则)",
    criteria03Desc: "AI 实施严格的对照排除，防止以下情形引起误诊：",
    criteria03Item1Title: "水渍 / 水垢残留",
    criteria03Item1Desc: "水分蒸发残留的单一平滑弯月边缘线",
    criteria03Item2Title: "食物 / 油脂飞溅",
    criteria03Item2Desc: "单色平坦附着，无立体孢子结构",
    criteria03Item3Title: "物理刮痕 / 摩擦磨损",
    criteria03Item3Desc: "机械损伤造成的锐利几何线条或凹坑",
    criteria03Item4Title: "阴影 / 纤维粉尘",
    criteria03Item4Desc: "光线入射角阴影过渡与表面静电附着毛絮",
    criteria03Note: "* 凡表面质感平滑、光泽均匀或为规则单色线状条痕者，直接判定为非霉菌污渍。",
    modalCloseBtn: "确认并关闭",

    footerCopyright: "MycoScan Vision AI // 鉴伪分析平台 © 2026",
    footerProtocolBtn: "查阅严谨科学鉴别规程",
  },
  ja: {
    appTitle: "MycoScan Vision AI",
    systemActive: "システム状態: 解析中 (ACTIVE)",
    secureLink: "セキュアリンク: 256-BIT",
    node: "ノード: JP-TYO-03",
    latency: "遅延: 12ms",
    criteriaGuideBtn: "判別基準ガイド",
    microbeHeaderBtn: "微生物図鑑",
    engineBadge: "エンジン:",
    languageSelect: "言語切替",
    deviceMobileBadge: "モバイル最適化モード",
    deviceTabletBadge: "タブレット最適化モード",
    deviceDesktopBadge: "デスクトップProモード",
    deviceOptimizedSub: "省電力リソース最適化・レスポンシブ",
    nativeCameraBtn: "即時カメラ撮影",
    imageOptimizedBadge: "画像軽量化圧縮完了",

    telemetryOnline: "VISION_AI_SPECTROMETRIC_CORE // オンライン",
    mainHeadline: "カビ vs 単純な汚れ 高精度識別システム",
    mainSubhead: "不規則な円形コロニー、菌糸体の微細な質感、多色スペクトルを解析し、水垢・油汚れ・擦り傷と対比してカビの有無と人体・日常生活への危険度(0〜100)を科学的に算出します。",
    step1Header: "1. 質感・菌糸体",
    step1Sub: "胞子綿毛・不規則コロニー",
    step2Header: "2. 誤診防止",
    step2Sub: "水垢・塵・スクラッチ排除",
    step3Header: "3. 生活危険度",
    step3Sub: "人体・生活リスク指数",

    opticalInputTitle: "光学検査入力テレメトリ",
    opticalInputSub: "カメラ / アップロード / 校正サンプル",
    dropzoneTitle: "検査対象の画像をここにドロップ",
    dropzoneSub: "JPG、PNG、WebP 高解像度マクロ写真に対応",
    selectFileBtn: "ファイル選択",
    cameraBtn: "リアルタイムカメラ",
    captureBtn: "撮影＆高精度解析",
    alignReticle: "照準レティクルの中心に対象を合わせてください",
    opticalInputReady: "光学データ入力完了",
    presetSampleBadge: "プリセット",
    magBtn: "拡大",
    resetBtn: "リセット",
    notesLabel: "周辺環境・観察補足メモ",
    optionalBadge: "任意",
    notesPlaceholder: "例: 浴室のシリコン目地 / 乾拭きしても落ちない...",
    reanalyzeBtn: "再解析実行",
    scanningBtn: "スキャン中...",
    calibrationSamplesTitle: "校正用基準サンプル (ワンクリック)",
    calibrationSamplesSub: "カビコロニー vs 単純汚れの標準データセット",
    moldTag: "カビ",
    stainTag: "汚れ",
    cameraAccessError: "カメラへのアクセス権限がないか、サポート外のブラウザです。",
    imageOnlyAlert: "画像ファイルのみアップロード可能です。",

    historyTitle: "検査キャッシュ履歴",
    historyPurge: "履歴クリア",
    riskHistoryLabel: "生活危険度",

    loadingStageInitial: "表面微細質感および菌糸体マトリクスを走査中...",
    loadingStage1: "第1段階: 形態学的質感・菌糸体(Hyphae)を抽出中...",
    loadingStage2: "第2段階: 水垢・食品汚れ・擦り傷との対比検証中...",
    loadingStage3: "第3段階: 人体への健康影響・生活危険度(0〜100)を評価中...",
    loadingPipelineTitle: "分光バイオ解析パイプライン実行中",
    loadingChecking1: "放射状菌糸フィラメントおよび胞子綿毛の検出",
    loadingChecking2: "水垢メニスカスおよび表面スクラッチの対比",
    loadingChecking3: "人体への健康被害・生活環境リスク指数の算出",

    analysisErrorTitle: "解析パイプラインエラー",
    retryBtn: "再試行",

    standbyTitle: "待機中 // 光学データ取得準備完了",
    standbySub: "左側の領域から写真をアップロードするかサンプルを選択すると、AIによるリアルタイム判別が開始されます。",
    standbyStep1Title: "01. 形態学的検査",
    standbyStep1Desc: "胞子綿毛質感、不規則コロニー、多色スペクトル解析",
    standbyStep2Title: "02. 誤診防止対比",
    standbyStep2Desc: "水垢輪郭、油汚れ、摩擦痕、埃束の完全排除",
    standbyStep3Title: "03. 危険度＆対策",
    standbyStep3Desc: "0〜100の健康・生活危険度および安全な除菌手順",

    reportTitle: "生体形態学的 高精度解析レポート",
    microbeGuideBtn: "菌種・汚れ図鑑",
    inspectMicrobeBtn: "詳細図鑑",
    exportTxtBtn: "レポート出力 (.txt)",
    exportTxtDone: "出力完了",
    exportSuccessToast: "TXT解析レポートが生成・保存されました",
    copySummaryBtn: "要約コピー",
    copiedBtn: "コピー完了",
    printBtn: "印刷",
    taxonEstimateLabel: "推定菌種:",
    substrateLabel: "付着基材:",
    riskGaugeLabel: "人体·生活危険度",
    riskTierSafe: "人体無害 · 生活安全",
    riskTierLow: "軽微な衛生注意",
    riskTierModerate: "呼吸器·生活環境注意",
    riskTierHigh: "人体·生活高危険",
    riskTierCritical: "即時健康脅威 (緊急対処)",
    moldDetectedStatus: "カビを検出",
    stainDetectedStatus: "汚れと判定 (非カビ)",
    actionRequiredMold: "対応: 直ちに除菌防カビ措置および隔離を実施してください",
    actionSuspectedMold: "対応: 殺菌消毒および経過観察を推奨します",
    actionCleanStain: "対応: 通常の表面用洗剤で清掃可能です",
    actionInconclusive: "対応: 拡大撮影または再スキャンを推奨します",

    verdictMoldConfirmed: "カビ確定 (MOLD_CONFIRMED)",
    verdictMoldSuspected: "カビの疑い強 (MOLD_SUSPECTED)",
    verdictSimpleStain: "単純な汚れ/非カビ (SIMPLE_STAIN)",
    verdictInconclusive: "判定保留/要確認",

    severityCritical: "危険度: 深刻 (CRITICAL)",
    severityHigh: "危険度: 高 (HIGH)",
    severityMedium: "危険度: 中 (MEDIUM)",
    severityLow: "危険度: 軽微 (LOW)",
    severityNominal: "危険度: 安全 (NOMINAL)",

    step01Title: "生体形態学的証拠 (MORPHOLOGY)",
    step01Sub: "微細構造検査",
    surfaceTextureLabel: "表面微細質感",
    colonyPatternLabel: "コロニー発生パターン",
    hyphaeScanLabel: "クモの巣状菌糸体 (HYPHAE) 検出:",
    hyphaePositive: "陽性 (検出)",
    hyphaeNegative: "陰性 (未検出)",
    chromaticProfileLabel: "識別された複合色スペクトル:",

    step02Title: "汚れ対比検証 (DIFFERENTIAL)",
    step02Sub: "誤診防止厳密検査",
    decisiveRationaleLabel: "判別の決定的な核心論拠:",
    smoothLinearLabel: "滑らかな単一線状または単色汚れか?",
    trueStain: "はい (汚れ特性)",
    falseOrganic: "いいえ (生物特性)",
    limescaleLabel: "水垢 / カルシウム痕:",
    foodSpillLabel: "食品 / 油跳ね汚れ:",
    scratchLabel: "擦り傷 / 影の歪み:",
    dustLintLabel: "埃の塊 / 繊維くず:",

    expertNarrativeTitle: "Vision AI 専門家総合所見書",
    remediationProtocolTitle: "段階的除菌・除去プロトコル",
    environmentalControlTitle: "再発防止および環境湿度管理",

    chatTitle: "AI専門家 1:1 オンライン相談",
    chatSub: "現在の解析画像に基づいた個別アドバイスを提供します",
    frequentInquiriesTitle: "よくある質問:",
    chatWelcome: "AI専門家相談窓口へようこそ。除菌剤の希釈比率、安全性、再発防止策などについて何でもご質問ください。",
    chatPlaceholder: "除菌薬剤、健康被害、換気方法について質問を入力...",
    sendBtn: "送信",
    generatingConsult: "専門家見解を生成中...",
    suggestedQ1: "塩素系漂白剤やエタノールで完全死滅できますか？",
    suggestedQ2: "呼吸器やアレルギーに対する健康リスクはどの程度ですか？",
    suggestedQ3: "壁紙の奥の石膏ボードまで菌糸が侵入している可能性は？",
    suggestedQ4: "再発を防ぐために維持すべき推奨湿度は何％ですか？",

    criteriaModalTitle: "Vision AI カビ判別厳格プロトコル",
    criteriaModalSub: "誤診防止のための3段階検証アルゴリズム",
    criteria01Title: "01 // 形態および生育パターン規格",
    criteria01Desc: "カビは平坦な無機着色とは異なり、明確な生物学的生育特徴を示します。",
    criteria01Item1Title: "01. 不規則な円形コロニー",
    criteria01Item1Desc: "中心から外側へ放射状に広がるドットおよびクラスター結節",
    criteria01Item2Title: "02. クモの巣状菌糸体 (Hyphae)",
    criteria01Item2Desc: "微細な亀裂に沿って伸びるフィラメントおよび分岐構造",
    criteria01Item3Title: "03. 綿毛・胞子の立体質感",
    criteria01Item3Desc: "平面ではなく微細な胞子が突起した3次元ベルベット質感",
    criteria02Title: "02 // 複合色スペクトル分布",
    criteria02Desc: "単一色ではなく、黒・青灰色・緑・白・黄褐色などが層状に混在します。",
    criteria03Title: "03 // 単純な汚れの排除原則 (誤診防止)",
    criteria03Desc: "AIは誤診を防ぐため、以下の項目と厳密に対比検証を行います:",
    criteria03Item1Title: "水垢 / カルシウム残留",
    criteria03Item1Desc: "水分蒸発による滑らかな単一メニスカス輪郭線",
    criteria03Item2Title: "食品 / 液体汚れ",
    criteria03Item2Desc: "単色の跳ね跡、胞子構造のない平坦な表面",
    criteria03Item3Title: "擦り傷 / スクラッチ",
    criteria03Item3Desc: "物理的摩耗による鋭利な幾何学的線や凹み",
    criteria03Item4Title: "影 / 繊維埃",
    criteria03Item4Desc: "光の角度によるグラデーションおよび静電気繊維",
    criteria03Note: "※ 表面が滑らかで単一色の均一な線状痕は、単純な汚れとして確定判定されます。",
    modalCloseBtn: "確認して閉じる",

    footerCopyright: "MycoScan Vision AI // 鑑定分析プラットフォーム © 2026",
    footerProtocolBtn: "科学的判別プロトコルを確認",
  },
  ru: {
    appTitle: "MycoScan Vision AI",
    systemActive: "СТАТУС: АНАЛИЗ_АКТИВЕН",
    secureLink: "ЗАЩИТА: 256-BIT",
    node: "УЗЕЛ: EU-FRA-05",
    latency: "ЗАДЕРЖКА: 22ms",
    criteriaGuideBtn: "КРИТЕРИИ ДИАГНОСТИКИ",
    microbeHeaderBtn: "Справочник",
    engineBadge: "ДВИЖОК:",
    languageSelect: "Язык",
    deviceMobileBadge: "Мобильная оптимизация",
    deviceTabletBadge: "Режим планшета",
    deviceDesktopBadge: "Режим ПК Pro",
    deviceOptimizedSub: "Энергосбережение и адаптивный интерфейс",
    nativeCameraBtn: "Быстрое фото",
    imageOptimizedBadge: "Изображение оптимизировано",

    telemetryOnline: "VISION_AI_SPECTROMETRIC_CORE // ОНЛАЙН",
    mainHeadline: "Система Дискриминации: Плесень vs Бытовые Пятна",
    mainSubhead: "Высокоточная дифференциация колоний, мицелия и цветового спектра с оценкой опасности для здоровья человека и повседневной жизни (0-100).",
    step1Header: "1. Текстура / Гифы",
    step1Sub: "Споровый бархат",
    step2Header: "2. Исключение",
    step2Sub: "Пятна и царапины",
    step3Header: "3. Оценка риска",
    step3Sub: "0-100 Опасность для жизни",

    opticalInputTitle: "Оптическая Телеметрия",
    opticalInputSub: "Камера / Загрузка / Калибровочные образцы",
    dropzoneTitle: "Перетащите изображение загрязнения сюда",
    dropzoneSub: "Поддерживаются файлы JPG, PNG, WebP высокого разрешения",
    selectFileBtn: "Выбрать файл",
    cameraBtn: "Камера в реальном времени",
    captureBtn: "Снимок и анализ",
    alignReticle: "Совместите объект с центром оптической сетки",
    opticalInputReady: "Оптические данные получены",
    presetSampleBadge: "Образец",
    magBtn: "Увеличение",
    resetBtn: "Сброс",
    notesLabel: "Дополнительные примечания / Контекст среды",
    optionalBadge: "Опционально",
    notesPlaceholder: "Например: Силиконовый шов в ванной / Не стирается сухой тряпкой...",
    reanalyzeBtn: "Повторный анализ",
    scanningBtn: "Сканирование...",
    calibrationSamplesTitle: "Калибровочные образцы (в 1 клик)",
    calibrationSamplesSub: "Стандартные пресеты: колонии плесени vs бытовые пятна",
    moldTag: "ПЛЕСЕНЬ",
    stainTag: "ПЯТНО",
    cameraAccessError: "Доступ к камере запрещен или не поддерживается браузером.",
    imageOnlyAlert: "Разрешена загрузка только изображений.",

    historyTitle: "Журнал проверок",
    historyPurge: "Очистить",
    riskHistoryLabel: "Риск для жизни",

    loadingStageInitial: "Сканирование текстуры поверхности и матрицы гиф...",
    loadingStage1: "Этап 1: Извлечение морфологической текстуры и мицелия...",
    loadingStage2: "Этап 2: Дифференциальное исключение (накипь / жир / царапины)...",
    loadingStage3: "Этап 3: Оценка угрозы для здоровья и быта (0-100)...",
    loadingPipelineTitle: "Выполняется спектрально-биологический анализ",
    loadingChecking1: "Поиск радиальных нитей мицелия и спорового налета",
    loadingChecking2: "Сопоставление с контурами накипи и царапинами",
    loadingChecking3: "Расчет индекса угрозы для здоровья и жилой среды",

    analysisErrorTitle: "Ошибка выполнения анализа",
    retryBtn: "Повторить анализ",

    standbyTitle: "Режим ожидания // Готов к получению оптических данных",
    standbySub: "Загрузите макрофотографию загрязненного участка или выберите калибровочный образец слева для запуска ИИ-верификации.",
    standbyStep1Title: "01. Морфология",
    standbyStep1Desc: "Бархатистость спор, нерегулярность колоний, спектр оттенков",
    standbyStep2Title: "02. Исключение",
    standbyStep2Desc: "Исключение менисков накипи, жира, механических царапин",
    standbyStep3Title: "03. Угроза жизни",
    standbyStep3Desc: "Оценка угрозы для здоровья и быта (0-100) и меры дезинфекции",

    reportTitle: "Биоморфологический Аналитический Отчет",
    microbeGuideBtn: "Справочник микроорганизмов",
    inspectMicrobeBtn: "Инфо о таксоне",
    exportTxtBtn: "Экспорт отчета (.txt)",
    exportTxtDone: "Экспортировано",
    exportSuccessToast: "TXT отчет успешно сформирован и загружен",
    copySummaryBtn: "Копировать",
    copiedBtn: "Скопировано",
    printBtn: "Печать",
    taxonEstimateLabel: "Предполагаемый таксон:",
    substrateLabel: "Субстрат:",
    riskGaugeLabel: "Риск для жизни",
    riskTierSafe: "Безопасно для здоровья и быта",
    riskTierLow: "Низкий бытовой риск",
    riskTierModerate: "Риск для дыхания и жилья",
    riskTierHigh: "Высокий риск для здоровья",
    riskTierCritical: "Критическая угроза здоровью",
    moldDetectedStatus: "Обнаружена плесень",
    stainDetectedStatus: "Бытовое загрязнение (не плесень)",
    actionRequiredMold: "Действие: Требуется срочная дезинфекция и изоляция",
    actionSuspectedMold: "Действие: Рекомендуется антисептическая обработка",
    actionCleanStain: "Действие: Достаточно обычной влажной уборки",
    actionInconclusive: "Действие: Рекомендуется повторное сканирование с увеличением",

    verdictMoldConfirmed: "Плесень подтверждена (MOLD_CONFIRMED)",
    verdictMoldSuspected: "Подозрение на плесень (MOLD_SUSPECTED)",
    verdictSimpleStain: "Обычное пятно (SIMPLE_STAIN)",
    verdictInconclusive: "Неопределенно / Требуется уточнение",

    severityCritical: "Опасность: Критическая (CRITICAL)",
    severityHigh: "Опасность: Высокая (HIGH)",
    severityMedium: "Опасность: Средняя (MEDIUM)",
    severityLow: "Опасность: Низкая (LOW)",
    severityNominal: "Опасность: Безопасно (NOMINAL)",

    step01Title: "Морфологические Свидетельства (MORPHOLOGY)",
    step01Sub: "Микроструктурный анализ",
    surfaceTextureLabel: "Текстура поверхности",
    colonyPatternLabel: "Паттерн колонии",
    hyphaeScanLabel: "Обнаружение нитей гиф (HYPHAE):",
    hyphaePositive: "Положительно (Обнаружено)",
    hyphaeNegative: "Отрицательно (Не обнаружено)",
    chromaticProfileLabel: "Цветовой спектральный профиль:",

    step02Title: "Дифференциальное Исключение (DIFFERENTIAL)",
    step02Sub: "Исключение ложных срабатываний",
    decisiveRationaleLabel: "Ключевое диагностическое обоснование:",
    smoothLinearLabel: "Гладкий / однородный линейный след?",
    trueStain: "Да (Признак пятна)",
    falseOrganic: "Нет (Био-структура)",
    limescaleLabel: "Водный камень / Накипь:",
    foodSpillLabel: "Пищевые / Жировые брызги:",
    scratchLabel: "Царапины / Искажение света:",
    dustLintLabel: "Скопления пыли / Ворс:",

    expertNarrativeTitle: "Экспертное Заключение Vision AI",
    remediationProtocolTitle: "Протокол Химической Обработки",
    environmentalControlTitle: "Контроль Влажности и Предотвращение Рецидивов",

    chatTitle: "Интерактивная Консультация ИИ-Эксперта",
    chatSub: "Прямые ответы и руководство на основе текущего снимка",
    frequentInquiriesTitle: "Частые вопросы:",
    chatWelcome: "ИИ-консультант готов к работе. Вы можете задать любые вопросы о химических препаратах, концентрациях растворов и профилактике.",
    chatPlaceholder: "Задайте вопрос о дезинфекции, токсичности или влажности...",
    sendBtn: "Отправить",
    generatingConsult: "Формирование ответа...",
    suggestedQ1: "Эффективны ли хлорные отбеливатели и фунгициды в данном случае?",
    suggestedQ2: "Представляет ли данный вид опасность для дыхательных путей?",
    suggestedQ3: "Мог ли мицелий проникнуть внутрь гипсокартона?",
    suggestedQ4: "Какой уровень влажности рекомендуется поддерживать?",

    criteriaModalTitle: "Протокол Диагностики Vision AI",
    criteriaModalSub: "Трехэтапная биологическая верификация",
    criteria01Title: "01 // Морфология и паттерны роста",
    criteria01Desc: "В отличие от неорганических пятен, грибной мицелий обладает биологическим морфогенезом.",
    criteria01Item1Title: "01. Неправильные колонии",
    criteria01Item1Desc: "Радиальные точки и кластерные узлы, расходящиеся от центра",
    criteria01Item2Title: "02. Гифальные нити",
    criteria01Item2Desc: "Микроскопические ветвящиеся структуры в порах материала",
    criteria01Item3Title: "03. Бархатистая текстура",
    criteria01Item3Desc: "Трехмерный объемный слой созревающих спор",
    criteria02Title: "02 // Цветовой спектр",
    criteria02Desc: "Колонии плесени содержат неоднородные слои черного, сине-серого, зеленого, белого и охристого оттенков.",
    criteria03Title: "03 // Исключение ложных срабатываний",
    criteria03Desc: "ИИ строго дифференцирует следующие артефакты:",
    criteria03Item1Title: "Водный камень / Накипь",
    criteria03Item1Desc: "Гладкая каемка высохшей капли, монохромный край",
    criteria03Item2Title: "Органические брызги",
    criteria03Item2Desc: "Плоское однородное пятно без спорового объема",
    criteria03Item3Title: "Механические царапины",
    criteria03Item3Desc: "Резкие геометрические сколы и следы трения",
    criteria03Item4Title: "Тени / Текстильный ворс",
    criteria03Item4Desc: "Оптические градиенты освещения и статическая пыль",
    criteria03Note: "* Поверхности с гладким блеском или линейными однородными полосами классифицируются как НЕ ПЛЕСЕНЬ.",
    modalCloseBtn: "Понятно",

    footerCopyright: "MycoScan Vision AI // Экспертная платформа © 2026",
    footerProtocolBtn: "Научные протоколы дискриминации",
  },
  es: {
    appTitle: "MycoScan Vision AI",
    systemActive: "ESTADO: ANÁLISIS_ACTIVO",
    secureLink: "ENLACE_SEGURO: 256-BIT",
    node: "NODO: ES-MAD-01",
    latency: "LATENCIA: 15ms",
    criteriaGuideBtn: "GUÍA DE CRITERIOS",
    microbeHeaderBtn: "Guía de Microbios",
    engineBadge: "MOTOR:",
    languageSelect: "Idioma",
    deviceMobileBadge: "Modo Móvil Optimizado",
    deviceTabletBadge: "Modo Tableta",
    deviceDesktopBadge: "Modo Escritorio Pro",
    deviceOptimizedSub: "Ahorro de energía y diseño adaptativo",
    nativeCameraBtn: "Captura de Cámara Rápida",
    imageOptimizedBadge: "Imagen comprimida y optimizada",

    telemetryOnline: "NÚCLEO_ESPECTROMÉTRICO_IA // EN LÍNEA",
    mainHeadline: "Discriminador de Moho Biológico vs Manchas Inorgánicas",
    mainSubhead: "Discriminación rigurosa por visión artificial inspeccionando colonias, micelio, espectro cromático y evaluando el peligro para la salud humana y la vida diaria (0-100).",
    step1Header: "1. Textura / Hifas",
    step1Sub: "Malla de esporas",
    step2Header: "2. Exclusión",
    step2Sub: "Manchas y roces",
    step3Header: "3. Riesgo Vital",
    step3Sub: "0-100 Peligro Diario",

    opticalInputTitle: "Telemetría de Entrada Óptica",
    opticalInputSub: "Cámara / Subida / Muestras de calibración",
    dropzoneTitle: "Arrastre aquí la imagen a inspeccionar",
    dropzoneSub: "Compatible con fotografías JPG, PNG, WebP en alta resolución.",
    selectFileBtn: "Seleccionar Archivo",
    cameraBtn: "Cámara Óptica",
    captureBtn: "Capturar y Analizar",
    alignReticle: "Alinee el objetivo en la retícula central",
    opticalInputReady: "Entrada Óptica Lista",
    presetSampleBadge: "Muestra Predefinida",
    magBtn: "Zoom",
    resetBtn: "Reiniciar",
    notesLabel: "Notas de Observación / Contexto Ambiental",
    optionalBadge: "Opcional",
    notesPlaceholder: "Ej: Sellador de baño / No se quita con paño seco...",
    reanalyzeBtn: "Reanalizar",
    scanningBtn: "Escaneando...",
    calibrationSamplesTitle: "Muestras de Calibración (1 Clic)",
    calibrationSamplesSub: "Presets normalizados: Moho vs Mancha Común",
    moldTag: "MOHO",
    stainTag: "MANCHA",
    cameraAccessError: "Permiso de cámara denegado o navegador no compatible.",
    imageOnlyAlert: "Solo se admiten archivos de imagen.",

    historyTitle: "Caché de Inspección",
    historyPurge: "Vaciar",
    riskHistoryLabel: "Riesgo Vital",

    loadingStageInitial: "Escaneando textura superficial y matriz de hifas...",
    loadingStage1: "Etapa 1: Extrayendo textura morfológica y micelio...",
    loadingStage2: "Etapa 2: Exclusión diferencial (calcáreo / grasa / roces)...",
    loadingStage3: "Etapa 3: Evaluando peligro para la salud y la vida diaria (0-100)...",
    loadingPipelineTitle: "Canal Espectrométrico en Ejecución",
    loadingChecking1: "Verificando filamentos radiales y esporas",
    loadingChecking2: "Diferenciando meniscos de cal y contraste de polvo",
    loadingChecking3: "Calculando índice de riesgo para la salud y el hogar",

    analysisErrorTitle: "Error de Ejecución de Análisis",
    retryBtn: "Reintentar Análisis",

    standbyTitle: "Sistema en Espera // Listo para Captura Óptica",
    standbySub: "Suba una macrofotografía o seleccione una muestra a la izquierda para iniciar la verificación biológica en tiempo real.",
    standbyStep1Title: "01. Morfología",
    standbyStep1Desc: "Textura aterciopelada, colonias irregulares, espectro cromático",
    standbyStep2Title: "02. Exclusión",
    standbyStep2Desc: "Exclusión de marcas de agua, grasa, raspaduras y sombras",
    standbyStep3Title: "03. Riesgo Vital",
    standbyStep3Desc: "Índice de peligro humano y doméstico (0-100) y protocolo de erradicación",

    reportTitle: "Informe de Análisis Bio-Morfológico",
    microbeGuideBtn: "Guía de Microbios y Manchas",
    inspectMicrobeBtn: "Info de Especie",
    exportTxtBtn: "Exportar Informe (.txt)",
    exportTxtDone: "Exportado",
    exportSuccessToast: "Informe TXT generado y descargado con éxito",
    copySummaryBtn: "Copiar Resumen",
    copiedBtn: "Copiado",
    printBtn: "Imprimir",
    taxonEstimateLabel: "Taxón Estimado:",
    substrateLabel: "Sustrato:",
    riskGaugeLabel: "Riesgo Vital",
    riskTierSafe: "Seguro para la Salud y Hogar",
    riskTierLow: "Precaución Higiénica Baja",
    riskTierModerate: "Riesgo Respiratorio Moderado",
    riskTierHigh: "Alto Peligro para la Salud",
    riskTierCritical: "Peligro Crítico para la Vida",
    moldDetectedStatus: "Moho Detectado",
    stainDetectedStatus: "Mancha Común (No Moho)",
    actionRequiredMold: "Acción: Se requiere eliminación inmediata y aislamiento",
    actionSuspectedMold: "Acción: Se recomienda desinfección y observación",
    actionCleanStain: "Acción: Limpieza estándar de superficie adecuada",
    actionInconclusive: "Acción: Se recomienda reescanear con mayor aumento",

    verdictMoldConfirmed: "Moho Confirmado (MOLD_CONFIRMED)",
    verdictMoldSuspected: "Sospecha de Moho (MOLD_SUSPECTED)",
    verdictSimpleStain: "Mancha Simple (SIMPLE_STAIN)",
    verdictInconclusive: "Verificación No Concluyente",

    severityCritical: "Severidad: Crítica (CRITICAL)",
    severityHigh: "Severidad: Alta (HIGH)",
    severityMedium: "Severidad: Media (MEDIUM)",
    severityLow: "Severidad: Baja (LOW)",
    severityNominal: "Severidad: Nominal (NOMINAL)",

    step01Title: "Evidencia Morfológica",
    step01Sub: "Microestructura",
    surfaceTextureLabel: "Textura Superficial",
    colonyPatternLabel: "Patrón de Colonia",
    hyphaeScanLabel: "Escaneo de Filamentos (HYPHAE):",
    hyphaePositive: "Positivo (Detectado)",
    hyphaeNegative: "Negativo (Ausente)",
    chromaticProfileLabel: "Perfil de Espectro Cromático:",

    step02Title: "Exclusión Diferencial",
    step02Sub: "Comparación de Manchas",
    decisiveRationaleLabel: "Fundamento Diferencial Decisivo:",
    smoothLinearLabel: "¿Perfil liso / lineal uniforme?",
    trueStain: "Sí (Característica de Mancha)",
    falseOrganic: "No (Estructura Orgánica)",
    limescaleLabel: "Cal / Marca de Agua:",
    foodSpillLabel: "Comida / Grasa:",
    scratchLabel: "Arañazo / Distorsión de Sombra:",
    dustLintLabel: "Polvo / Fibras:",

    expertNarrativeTitle: "Dictamen Técnico del Consultor IA",
    remediationProtocolTitle: "Protocolo de Acción y Desinfección",
    environmentalControlTitle: "Protocolo de Control Ambiental",

    chatTitle: "Consultor Interactivo de Visión IA",
    chatSub: "Consultas de seguimiento basadas en el análisis actual",
    frequentInquiriesTitle: "Consultas Frecuentes:",
    chatWelcome: "Consultor de Visión IA listo. Pregunte cualquier duda sobre químicos de erradicación, diluciones o contención estructural.",
    chatPlaceholder: "Escriba su consulta técnica o de remediación...",
    sendBtn: "Enviar",
    generatingConsult: "Generando Dictamen...",
    suggestedQ1: "¿Qué agente químico (lejía/fungicida) es más eficaz?",
    suggestedQ2: "¿Representa un riesgo inmediato de toxicidad respiratoria?",
    suggestedQ3: "¿Pudo el micelio penetrar en el panel de yeso/pared?",
    suggestedQ4: "¿Qué umbral de humedad relativa se recomienda?",

    criteriaModalTitle: "Protocolo Diagnóstico Riguroso de Visión IA",
    criteriaModalSub: "Verificación Biológica en 3 Fases",
    criteria01Title: "01 // Morfología y Patrón de Crecimiento",
    criteria01Desc: "A diferencia de las manchas inorgánicas planas, el micelio fúngico presenta una morfogénesis biológica distintiva.",
    criteria01Item1Title: "01. Colonias Irregulares",
    criteria01Item1Desc: "Puntos de dispersión centrífuga y nódulos agrupados",
    criteria01Item2Title: "02. Filamentos de Hifas",
    criteria01Item2Desc: "Estructuras microscópicas ramificadas en poros y grietas",
    criteria01Item3Title: "03. Textura Aterciopelada",
    criteria01Item3Desc: "Capa tridimensional de esporas superficiales",
    criteria02Title: "02 // Distribución del Espectro Cromático",
    criteria02Desc: "Las colonias de moho exhiben capas cromáticas heterogéneas (negro, azul-grisáceo, verde, blanco y ocre).",
    criteria03Title: "03 // Regla de Exclusión Diferencial",
    criteria03Desc: "La IA aplica criterios estrictos para evitar falsos positivos:",
    criteria03Item1Title: "Cal / Gotas de Agua",
    criteria03Item1Desc: "Contorno liso por evaporación de menisco",
    criteria03Item2Title: "Salpicadura de Comida",
    criteria03Item2Desc: "Perímetro plano monocromático sin volumen de esporas",
    criteria03Item3Title: "Arañazos / Rozaduras",
    criteria03Item3Desc: "Abrasión mecánica e indentación geométrica",
    criteria03Item4Title: "Sombra / Pelusa",
    criteria03Item4Desc: "Gradiente de iluminación y mechones electrostáticos",
    criteria03Note: "* Superficies con brillo liso o marcas lineales uniformes se clasifican definitivamente como NO MOHO.",
    modalCloseBtn: "Aceptar y Cerrar",

    footerCopyright: "MycoScan Vision AI // Plataforma Forense © 2026",
    footerProtocolBtn: "Ver Protocolo Científico Riguroso",
  },
  de: {
    appTitle: "MycoScan Vision AI",
    systemActive: "SYSTEMSTATUS: ANALYSE_AKTIV",
    secureLink: "SICHERE_VERBINDUNG: 256-BIT",
    node: "KNOTEN: DE-FRA-02",
    latency: "LATENZ: 11ms",
    criteriaGuideBtn: "KRITERIEN-GUIDE",
    microbeHeaderBtn: "Mikrobenlexikon",
    engineBadge: "ENGINE:",
    languageSelect: "Sprache",
    deviceMobileBadge: "Mobil optimiert",
    deviceTabletBadge: "Tablet-Modus",
    deviceDesktopBadge: "Desktop Pro Modus",
    deviceOptimizedSub: "Ressourcen- & Energiesparmodus aktiv",
    nativeCameraBtn: "Schnellaufnahme",
    imageOptimizedBadge: "Bilddaten komprimiert & optimiert",

    telemetryOnline: "SPEKTROMETRISCHER_KERN // ONLINE",
    mainHeadline: "Bio-Schimmel vs. Anorganische Flecken Diskriminator",
    mainSubhead: "Hochpräzise KI-Bildanalyse zur Unterscheidung von Schimmel und Flecken sowie Bewertung des Risikos für menschliche Gesundheit und Alltag (0-100).",
    step1Header: "1. Textur / Hyphen",
    step1Sub: "Sporen-Samtstruktur",
    step2Header: "2. Ausschluss",
    step2Sub: "Flecken & Kratzer",
    step3Header: "3. Lebensrisiko",
    step3Sub: "0-100 Gesundheitsrisiko",

    opticalInputTitle: "Optische Eingangstelemetrie",
    opticalInputSub: "Kamera / Upload / Kalibrierproben",
    dropzoneTitle: "Prüfbild hier ablegen",
    dropzoneSub: "Unterstützt hochauflösende JPG-, PNG- und WebP-Aufnahmen.",
    selectFileBtn: "Datei auswählen",
    cameraBtn: "Optische Kamera",
    captureBtn: "Aufnehmen & Analysieren",
    alignReticle: "Zielobjekt am optischen Fadenkreuz ausrichten",
    opticalInputReady: "Optische Daten bereit",
    presetSampleBadge: "Musterprobe",
    magBtn: "Zoom",
    resetBtn: "Reset",
    notesLabel: "Zusätzliche Beobachtungshinweise / Umgebungsdaten",
    optionalBadge: "Optional",
    notesPlaceholder: "z.B. Silikonfuge im Bad / Lässt sich trocken nicht abwischen...",
    reanalyzeBtn: "Neu analysieren",
    scanningBtn: "Scannen...",
    calibrationSamplesTitle: "Kalibrierungsproben (1-Klick-Test)",
    calibrationSamplesSub: "Standard-Datensätze: Schimmel vs. einfache Flecken",
    moldTag: "SCHIMMEL",
    stainTag: "FLECK",
    cameraAccessError: "Kamerazugriff verweigert oder Browser nicht unterstützt.",
    imageOnlyAlert: "Es können nur Bilddateien hochgeladen werden.",

    historyTitle: "Prüfprotokoll-Cache",
    historyPurge: "Löschen",
    riskHistoryLabel: "Lebensrisiko",

    loadingStageInitial: "Scanne Oberflächentextur & Hyphenmatrix...",
    loadingStage1: "Stufe 1: Morphologische Textur & Myzelstruktur erfassen...",
    loadingStage2: "Stufe 2: Differenzialausschluss (Kalk / Speisen / Kratzer)...",
    loadingStage3: "Stufe 3: Bewertung des Gesundheits- & Lebensrisikos (0-100)...",
    loadingPipelineTitle: "Biospektrometrische Pipeline aktiv",
    loadingChecking1: "Prüfe radiale Hyphenfilamente & Sporenmatten",
    loadingChecking2: "Differenziere Kalkmeniskus & Staubkontraste",
    loadingChecking3: "Berechne Gesundheits- und Wohnraum-Risikoindex (0-100)",

    analysisErrorTitle: "Fehler bei der Analyseausführung",
    retryBtn: "Analyse wiederholen",

    standbyTitle: "System-Bereitschaft // Bereit für optische Erfassung",
    standbySub: "Laden Sie ein Makrofoto hoch oder wählen Sie links eine Probe, um die Echtzeit-KI-Prüfung zu starten.",
    standbyStep1Title: "01. Morphologie",
    standbyStep1Desc: "Sporensamt, unregelmäßige Kolonien, chromatische Schichtung",
    standbyStep2Title: "02. Ausschlussprüfung",
    standbyStep2Desc: "Ausschluss von Wasserflecken, Fett, Kratzern und Schatten",
    standbyStep3Title: "03. Lebensrisiko",
    standbyStep3Desc: "0-100 Gesundheits- & Lebensrisikowert sowie Sanierungsprotokoll",

    reportTitle: "Biomorphologischer Analysebericht",
    microbeGuideBtn: "Mikroben- & Fleckenlexikon",
    inspectMicrobeBtn: "Taxon-Details",
    exportTxtBtn: "Bericht exportieren (.txt)",
    exportTxtDone: "Exportiert",
    exportSuccessToast: "TXT-Bericht erfolgreich erstellt und heruntergeladen",
    copySummaryBtn: "Zusammenfassung kopieren",
    copiedBtn: "Kopiert",
    printBtn: "Drucken",
    taxonEstimateLabel: "Geschätztes Taxon:",
    substrateLabel: "Substrat:",
    riskGaugeLabel: "Lebensrisiko",
    riskTierSafe: "Unbedenklich für Gesundheit & Alltag",
    riskTierLow: "Geringes Hygienerisiko",
    riskTierModerate: "Mäßiges Atemwegs- & Wohnrisiko",
    riskTierHigh: "Hohes Gesundheitsrisiko",
    riskTierCritical: "Akute Gesundheitsgefahr",
    moldDetectedStatus: "Schimmel nachgewiesen",
    stainDetectedStatus: "Einfacher Fleck (Kein Schimmel)",
    actionRequiredMold: "Aktion: Sofortige Sanierung & Eindämmung erforderlich",
    actionSuspectedMold: "Aktion: Desinfektion & Beobachtung empfohlen",
    actionCleanStain: "Aktion: Standardreinigung der Oberfläche ausreichend",
    actionInconclusive: "Aktion: Erneuter Scan mit Vergrößerung empfohlen",

    verdictMoldConfirmed: "Schimmel bestätigt (MOLD_CONFIRMED)",
    verdictMoldSuspected: "Schimmelverdacht (MOLD_SUSPECTED)",
    verdictSimpleStain: "Einfacher Fleck (SIMPLE_STAIN)",
    verdictInconclusive: "Nicht eindeutig / Nachprüfung erforderlich",

    severityCritical: "Gefahr: Kritisch (CRITICAL)",
    severityHigh: "Gefahr: Hoch (HIGH)",
    severityMedium: "Gefahr: Mittel (MEDIUM)",
    severityLow: "Gefahr: Gering (LOW)",
    severityNominal: "Gefahr: Unbedenklich (NOMINAL)",

    step01Title: "Morphologische Nachweise",
    step01Sub: "Mikrostruktur",
    surfaceTextureLabel: "Oberflächentextur",
    colonyPatternLabel: "Koloniemuster",
    hyphaeScanLabel: "Hyphen-Filamentscan:",
    hyphaePositive: "Positiv (Nachgewiesen)",
    hyphaeNegative: "Negativ (Nicht nachgewiesen)",
    chromaticProfileLabel: "Chromatisches Spektrum:",

    step02Title: "Differenzialausschluss",
    step02Sub: "Fleckenvergleich",
    decisiveRationaleLabel: "Entscheidende Differenzialbegründung:",
    smoothLinearLabel: "Glatte / lineare Struktur?",
    trueStain: "Ja (Fleckenmerkmal)",
    falseOrganic: "Nein (Biologische Struktur)",
    limescaleLabel: "Kalk / Wasserrand:",
    foodSpillLabel: "Lebensmittel / Fettspritzer:",
    scratchLabel: "Kratzer / Schattenartefakt:",
    dustLintLabel: "Staub / Textilfusseln:",

    expertNarrativeTitle: "Gutachterliche Stellungnahme der Vision-KI",
    remediationProtocolTitle: "Sanierungs- und Desinfektionsprotokoll",
    environmentalControlTitle: "Prävention & Raumklimakontrolle",

    chatTitle: "Interaktiver KI-Expertenberater",
    chatSub: "Individuelle Rückfragen basierend auf aktuellem Bildbefund",
    frequentInquiriesTitle: "Häufige Fragen:",
    chatWelcome: "KI-Expertenberater einsatzbereit. Stellen Sie Fragen zu Desinfektionsmitteln, Mischungsverhältnissen oder Schutzausrüstung.",
    chatPlaceholder: "Frage zu Sanierung, Chemikalien oder Schimmelrisiko eingeben...",
    sendBtn: "Senden",
    generatingConsult: "Erstelle Gutachten...",
    suggestedQ1: "Welches Mittel (Chlor/Wasserstoffperoxid/Alkohol) ist optimal?",
    suggestedQ2: "Besteht ein akutes Atemwegs- oder Allergierisiko?",
    suggestedQ3: "Könnten Hyphen bereits in die Trockenbauwand eingedrungen sein?",
    suggestedQ4: "Welche relative Luftfeuchtigkeit sollte zur Vermeidung gehalten werden?",

    criteriaModalTitle: "Strenges Vision-KI Diagnoseprotokoll",
    criteriaModalSub: "3-Stufen Bio-Verifikation & Differenzialausschluss",
    criteria01Title: "01 // Morphologie & Wachstumsmuster",
    criteria01Desc: "Im Gegensatz zu anorganischen Flecken zeigt Pilzmyzel eine biologische Morphogenese.",
    criteria01Item1Title: "01. Unregelmäßige Kolonien",
    criteria01Item1Desc: "Zentrifugale Punktestreuung und gehäufte Knoten",
    criteria01Item2Title: "02. Hyphenfilamente",
    criteria01Item2Desc: "Mikroskopische Verzweigungsstrukturen in porösen Rissen",
    criteria01Item3Title: "03. Samtige Textur",
    criteria01Item3Desc: "Dreidimensionale Schicht aus Sporenmatten",
    criteria02Title: "02 // Chromatische Spektrumsverteilung",
    criteria02Desc: "Schimmelkolonien zeigen heterogene Farbschichten (Schwarz, Blaugrau, Grün, Weiß und Ocker).",
    criteria03Title: "03 // Differenzialausschlussregel (Fehldiagnoseschutz)",
    criteria03Desc: "Die KI prüft streng gegen folgende Referenzursachen:",
    criteria03Item1Title: "Kalk / Wassertropfen",
    criteria03Item1Desc: "Glatte Meniskuskontur durch Verdunstungsrand",
    criteria03Item2Title: "Lebensmittel / Fett",
    criteria03Item2Desc: "Flacher Spritzer ohne dreidimensionale Sporenstruktur",
    criteria03Item3Title: "Kratzer / Schrammen",
    criteria03Item3Desc: "Mechanischer Abrieb und scharfe Einkerbungen",
    criteria03Item4Title: "Schatten / Faserstaub",
    criteria03Item4Desc: "Lichtgradienten und lose statische Faserflusen",
    criteria03Note: "* Oberflächen mit glattem Glanz oder gleichmäßigen linearen Streifen werden definitiv als KEIN SCHIMMEL eingestuft.",
    modalCloseBtn: "Bestätigen & Schließen",

    footerCopyright: "MycoScan Vision AI // Forensische Plattform © 2026",
    footerProtocolBtn: "Wissenschaftliches Protokoll einsehen",
  },
  fr: {
    appTitle: "MycoScan Vision AI",
    systemActive: "ÉTAT DU SYSTÈME: ANALYSE_ACTIVE",
    secureLink: "LIAISON_SÉCURISÉE: 256-BIT",
    node: "NŒUD: FR-PAR-01",
    latency: "LATENCE: 13ms",
    criteriaGuideBtn: "GUIDE DES CRITÈRES",
    microbeHeaderBtn: "Guide Microbes",
    engineBadge: "MOTEUR:",
    languageSelect: "Langue",
    deviceMobileBadge: "Mode Mobile Optimisé",
    deviceTabletBadge: "Mode Tablette",
    deviceDesktopBadge: "Mode Bureau Pro",
    deviceOptimizedSub: "Économie d'énergie et mise en page adaptative",
    nativeCameraBtn: "Prise de Vue Rapide",
    imageOptimizedBadge: "Image compressée et optimisée",

    telemetryOnline: "CŒUR_SPECTROMÉTRIQUE_IA // EN LIGNE",
    mainHeadline: "Discriminateur de Moisissures Biologiques vs Taches Simples",
    mainSubhead: "Discrimination rigoureuse par vision IA analysant les colonies, le mycélium, le spectre chromatique et évaluant le danger pour la santé et la vie quotidienne (0-100).",
    step1Header: "1. Texture / Hyphes",
    step1Sub: "Duvet de spores",
    step2Header: "2. Exclusion",
    step2Sub: "Taches & Rayures",
    step3Header: "3. Risque Vital",
    step3Sub: "0-100 Danger Quotidien",

    opticalInputTitle: "Télémétrie d'Entrée Optique",
    opticalInputSub: "Caméra / Fichier / Échantillons de calibration",
    dropzoneTitle: "Déposez l'image de la zone à inspecter ici",
    dropzoneSub: "Prend en charge les formats JPG, PNG, WebP en haute définition.",
    selectFileBtn: "Choisir un fichier",
    cameraBtn: "Caméra Optique",
    captureBtn: "Capturer & Analyser",
    alignReticle: "Alignez la cible sur le réticule optique",
    opticalInputReady: "Données Optiques Prêtes",
    presetSampleBadge: "Échantillon",
    magBtn: "Zoom",
    resetBtn: "Réinitialiser",
    notesLabel: "Notes d'Observation / Contexte Environnant",
    optionalBadge: "Facultatif",
    notesPlaceholder: "Ex: Joint silicone salle de bain / Ne part pas au chiffon sec...",
    reanalyzeBtn: "Réanalyser",
    scanningBtn: "Scan en cours...",
    calibrationSamplesTitle: "Échantillons de Calibration (1 Clic)",
    calibrationSamplesSub: "Jeux de données standard: Moisissures vs Taches simples",
    moldTag: "MOISISSURE",
    stainTag: "TACHE",
    cameraAccessError: "Accès caméra refusé ou navigateur non compatible.",
    imageOnlyAlert: "Seuls les fichiers image sont acceptés.",

    historyTitle: "Cache d'Inspection",
    historyPurge: "Effacer",
    riskHistoryLabel: "Risque Vital",

    loadingStageInitial: "Scan de la texture de surface et du réseau d'hyphes...",
    loadingStage1: "Étape 1: Extraction de la texture morphologique & du mycélium...",
    loadingStage2: "Étape 2: Exclusion différentielle (calcaire / graisse / rayures)...",
    loadingStage3: "Étape 3: Évaluation du danger pour la santé et le quotidien (0-100)...",
    loadingPipelineTitle: "Pipeline bio-spectrométrique en cours d'exécution",
    loadingChecking1: "Détection des filaments radiaux et du duvet de spores",
    loadingChecking2: "Différenciation des ménisques calcaires et des rayures",
    loadingChecking3: "Calcul de l'indice de danger sanitaire et domestique",

    analysisErrorTitle: "Erreur d'Exécution de l'Analyse",
    retryBtn: "Réessayer l'Analyse",

    standbyTitle: "Système en Veille // Prêt pour l'Acquisition Optique",
    standbySub: "Téléchargez une macrophotographie ou sélectionnez un échantillon à gauche pour lancer la vérification IA en temps réel.",
    standbyStep1Title: "01. Morphologie",
    standbyStep1Desc: "Duvet de spores, colonies irrégulières, couches chromatiques",
    standbyStep2Title: "02. Exclusion",
    standbyStep2Desc: "Exclusion des dépôts calcaires, graisses, rayures et ombres",
    standbyStep3Title: "03. Risque Vital",
    standbyStep3Desc: "Score de danger sanitaire et quotidien (0-100) et décontamination",

    reportTitle: "Rapport d'Analyse Bio-Morphologique",
    microbeGuideBtn: "Guide des Microbes & Taches",
    inspectMicrobeBtn: "Infos Espèce",
    exportTxtBtn: "Exporter le Rapport (.txt)",
    exportTxtDone: "Exporté",
    exportSuccessToast: "Rapport TXT généré et téléchargé avec succès",
    copySummaryBtn: "Copier le résumé",
    copiedBtn: "Copié",
    printBtn: "Imprimer",
    taxonEstimateLabel: "Taxon Estimé:",
    substrateLabel: "Substrat:",
    riskGaugeLabel: "Risque Vital",
    riskTierSafe: "Sûr pour la Santé & le Foyer",
    riskTierLow: "Vigilance Hygiène Légère",
    riskTierModerate: "Risque Respiratoire Modéré",
    riskTierHigh: "Danger Sanitaire Élevé",
    riskTierCritical: "Danger Critique pour la Santé",
    moldDetectedStatus: "Moisissure Détectée",
    stainDetectedStatus: "Tache Simple (Non biologique)",
    actionRequiredMold: "Action: Éradication immédiate et confinement requis",
    actionSuspectedMold: "Action: Désinfection et surveillance recommandées",
    actionCleanStain: "Action: Nettoyage de surface standard suffisant",
    actionInconclusive: "Action: Nouveau scan avec grossissement recommandé",

    verdictMoldConfirmed: "Moisissure Confirmée (MOLD_CONFIRMED)",
    verdictMoldSuspected: "Suspicion de Moisissure (MOLD_SUSPECTED)",
    verdictSimpleStain: "Tache Simple (SIMPLE_STAIN)",
    verdictInconclusive: "Vérification Non Concluante",

    severityCritical: "Gravité: Critique (CRITICAL)",
    severityHigh: "Gravité: Élevée (HIGH)",
    severityMedium: "Gravité: Moyenne (MEDIUM)",
    severityLow: "Gravité: Faible (LOW)",
    severityNominal: "Gravité: Négligeable (NOMINAL)",

    step01Title: "Preuves Morphologiques",
    step01Sub: "Microstructure",
    surfaceTextureLabel: "Texture de Surface",
    colonyPatternLabel: "Motif de Colonie",
    hyphaeScanLabel: "Scan des Filaments (HYPHAE):",
    hyphaePositive: "Positif (Détecté)",
    hyphaeNegative: "Négatif (Absent)",
    chromaticProfileLabel: "Profil du Spectre Chromatique:",

    step02Title: "Exclusion Différentielle",
    step02Sub: "Comparaison des Taches",
    decisiveRationaleLabel: "Raisonnement Différentiel Décisif:",
    smoothLinearLabel: "Profil lisse / linéaire uniforme?",
    trueStain: "Oui (Caractéristique de Tache)",
    falseOrganic: "Non (Structure Organique)",
    limescaleLabel: "Calcaire / Traces d'Eau:",
    foodSpillLabel: "Nourriture / Éclaboussures:",
    scratchLabel: "Rayures / Artefacts d'Ombre:",
    dustLintLabel: "Poussière / Fibres textiles:",

    expertNarrativeTitle: "Avis d'Expert du Consultant Vision IA",
    remediationProtocolTitle: "Protocole de Traitement et Décontamination",
    environmentalControlTitle: "Protocole de Contrôle Environnemental",

    chatTitle: "Consultant Interactif Vision IA",
    chatSub: "Conseils personnalisés en temps réel basés sur l'analyse",
    frequentInquiriesTitle: "Questions Fréquentes:",
    chatWelcome: "Consultant IA prêt. Posez vos questions sur les produits décontaminants, les ratios de dilution ou la prévention.",
    chatPlaceholder: "Posez une question technique ou de remédiation...",
    sendBtn: "Envoyer",
    generatingConsult: "Génération de l'avis...",
    suggestedQ1: "Quel agent chimique (javel/fongicide) est le plus adapté?",
    suggestedQ2: "Y a-t-il un risque immédiat d'inhalation ou d'allergie?",
    suggestedQ3: "Le mycélium a-t-il pu pénétrer dans le plâtre ou la cloison?",
    suggestedQ4: "Quel seuil d'humidité relative est conseillé pour éviter les récidives?",

    criteriaModalTitle: "Protocole Diagnostique Rigoureux Vision IA",
    criteriaModalSub: "Bio-Vérification & Exclusion en 3 Étapes",
    criteria01Title: "01 // Morphologie & Croissance",
    criteria01Desc: "Contrairement aux taches inorganiques plates, le mycélium fongique présente une morphogenèse biologique nette.",
    criteria01Item1Title: "01. Colonies Irrégulières",
    criteria01Item1Desc: "Points de dispersion centrifuge et nœuds regroupés",
    criteria01Item2Title: "02. Filaments d'Hyphes",
    criteria01Item2Desc: "Structures ramifiées microscopiques dans les micropores",
    criteria01Item3Title: "03. Texture Veloutée",
    criteria01Item3Desc: "Couche tridimensionnelle de spores superficielles",
    criteria02Title: "02 // Distribution du Spectre Chromatique",
    criteria02Desc: "Les colonies présentent des couches chromatiques hétérogènes (noir, gris-bleu, vert, blanc et ocre).",
    criteria03Title: "03 // Règle d'Exclusion Différentielle",
    criteria03Desc: "L'IA applique des critères stricts pour éviter les faux positifs:",
    criteria03Item1Title: "Calcaire / Traces d'Évaporation",
    criteria03Item1Desc: "Ménisque d'évaporation lisse sans relief de spores",
    criteria03Item2Title: "Éclaboussures d'Aliments",
    criteria03Item2Desc: "Périmètre monochrome plat et non biologique",
    criteria03Item3Title: "Rayures Mécaniques",
    criteria03Item3Desc: "Abrasion physique et indentations géométriques",
    criteria03Item4Title: "Ombres / Peluches",
    criteria03Item4Desc: "Gradients lumineux et fibres textiles électrostatiques",
    criteria03Note: "* Les surfaces lisses ou les marques linéaires uniformes sont formellement classées comme NON-MOISISSURES.",
    modalCloseBtn: "Confirmer & Fermer",

    footerCopyright: "MycoScan Vision AI // Plateforme Forensique © 2026",
    footerProtocolBtn: "Consulter le Protocole Scientifique",
  },
};
