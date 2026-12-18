import React, { useState, useEffect, useRef } from "react";
import { Header } from "./components/Header";
import { CriteriaModal } from "./components/CriteriaModal";
import { MicrobeGuideModal } from "./components/MicrobeGuideModal";
import { ImageUploader } from "./components/ImageUploader";
import { AnalysisReport } from "./components/AnalysisReport";
import { ExpertChat } from "./components/ExpertChat";
import { RaspberryPiPanel } from "./components/RaspberryPiPanel";
import { MoldAnalysisResult } from "./types";
import { LanguageProvider, useLanguage } from "./context/LanguageContext";
import { DeviceProvider, useDevice } from "./context/DeviceContext";
import { 
  Microscope, 
  Sparkles, 
  AlertCircle, 
  History, 
  Trash2, 
  Search, 
  Scale, 
  Terminal,
  Activity
} from "lucide-react";

function MoldVisionApp() {
  const { language, t } = useLanguage();
  const { isMobile, isTablet, isDesktop, isReducedMotion } = useDevice();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [lastMimeType, setLastMimeType] = useState<string>("image/jpeg");
  const [lastCustomNotes, setLastCustomNotes] = useState<string | undefined>(undefined);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [analysisResult, setAnalysisResult] = useState<MoldAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isCriteriaOpen, setIsCriteriaOpen] = useState<boolean>(false);
  const [isMicrobeGuideOpen, setIsMicrobeGuideOpen] = useState<boolean>(false);
  const [loadingStage, setLoadingStage] = useState<string>(t.loadingStageInitial);
  const [history, setHistory] = useState<Array<{ id: string; image: string; result: MoldAnalysisResult }>>([]);
  const [piRefreshTick, setPiRefreshTick] = useState<number>(0);

  const resultContainerRef = useRef<HTMLDivElement>(null);

  // Load history from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("mold_vision_history");
      if (saved) {
        setHistory(JSON.parse(saved));
      }
    } catch (e) {
      console.warn("Failed to load history:", e);
    }
  }, []);

  const saveToHistory = (image: string, result: MoldAnalysisResult) => {
    try {
      const newItem = { id: Date.now().toString(), image, result };
      const updated = [newItem, ...history.slice(0, 5)];
      setHistory(updated);
      localStorage.setItem("mold_vision_history", JSON.stringify(updated));
    } catch (e) {
      console.warn("History save error:", e);
    }
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("mold_vision_history");
  };

  // Perform Analysis API Call with selected language
  const handleAnalyze = async (imageBase64: string, mimeType: string, customNotes?: string) => {
    setSelectedImage(imageBase64);
    setLastMimeType(mimeType || "image/jpeg");
    setLastCustomNotes(customNotes);
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);
    setLoadingStage(t.loadingStage1);

    // Auto scroll to loading/result view on mobile & tablet for seamless UX
    if (isMobile || isTablet) {
      setTimeout(() => {
        resultContainerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 150);
    }

    const stage1Timer = setTimeout(() => {
      setLoadingStage(t.loadingStage1);
    }, 400);

    const stage2Timer = setTimeout(() => {
      setLoadingStage(t.loadingStage2);
    }, 1800);

    const stage3Timer = setTimeout(() => {
      setLoadingStage(t.loadingStage3);
    }, 3200);

    try {
      const response = await fetch("/api/analyze-mold", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64,
          mimeType,
          customNotes,
          language,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to execute vision analysis.");
      }

      setAnalysisResult(data);
      saveToHistory(imageBase64, data);
      setPiRefreshTick((prev) => prev + 1);

      if (isMobile || isTablet) {
        setTimeout(() => {
          resultContainerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 200);
      }
    } catch (err: any) {
      console.error("Analysis failed:", err);
      setError(err.message || "An unexpected error occurred during image processing. Please retry.");
    } finally {
      clearTimeout(stage1Timer);
      clearTimeout(stage2Timer);
      clearTimeout(stage3Timer);
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setSelectedImage(null);
    setAnalysisResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#050608] text-slate-300 flex flex-col font-sans selection:bg-emerald-500 selection:text-black">
      {/* Top Navigation with Language & Device Status */}
      <Header
        onOpenCriteria={() => setIsCriteriaOpen(true)}
        onOpenMicrobeGuide={() => setIsMicrobeGuideOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-3.5 sm:py-6 space-y-4 sm:space-y-5">
        {/* Intro Mission Banner */}
        <section className="relative rounded-xl bg-[#0d0f14] border border-white/10 p-3.5 sm:p-5 shadow-2xl overflow-hidden backdrop-blur-md">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4">
            <div className="space-y-1 sm:space-y-1.5 max-w-2xl">
              <div className="flex items-center space-x-2">
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono text-[9px] sm:text-[10px] uppercase tracking-wider flex items-center gap-1.5">
                  <Terminal className="w-3 h-3" />
                  {t.telemetryOnline}
                </span>
              </div>
              <h2 className="text-base sm:text-lg md:text-xl font-mono font-bold text-white tracking-tight uppercase">
                {t.mainHeadline}
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-400 leading-relaxed font-sans line-clamp-2 sm:line-clamp-none">
                {t.mainSubhead}
              </p>
            </div>

            {/* Quick 3-Rule Pillar Chips (Compact on mobile) */}
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2 shrink-0 text-center text-xs font-mono">
              <div className="p-2 sm:p-2.5 rounded-lg bg-[#050608] border border-white/5">
                <Search className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-400 mx-auto mb-0.5 sm:mb-1" />
                <span className="font-semibold text-white block text-[9px] sm:text-[10px] uppercase">{t.step1Header}</span>
                <span className="text-[8px] sm:text-[9px] text-slate-500 hidden sm:inline">{t.step1Sub}</span>
              </div>
              <div className="p-2 sm:p-2.5 rounded-lg bg-[#050608] border border-white/5">
                <Scale className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-400 mx-auto mb-0.5 sm:mb-1" />
                <span className="font-semibold text-white block text-[9px] sm:text-[10px] uppercase">{t.step2Header}</span>
                <span className="text-[8px] sm:text-[9px] text-slate-500 hidden sm:inline">{t.step2Sub}</span>
              </div>
              <div className="p-2 sm:p-2.5 rounded-lg bg-[#050608] border border-white/5">
                <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-400 mx-auto mb-0.5 sm:mb-1" />
                <span className="font-semibold text-white block text-[9px] sm:text-[10px] uppercase">{t.step3Header}</span>
                <span className="text-[8px] sm:text-[9px] text-slate-500 hidden sm:inline">{t.step3Sub}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Upload & Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
          {/* Left Column: Image Uploader & Tools (5 cols on lg) */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-5">
            <div className="p-3.5 sm:p-5 rounded-xl bg-[#0d0f14] border border-white/10 shadow-xl space-y-3 sm:space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-white/5">
                <h3 className="text-xs font-mono font-bold text-white uppercase flex items-center gap-2 tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  {t.opticalInputTitle}
                </h3>
                <span className="text-[10px] font-mono text-slate-500 uppercase">{t.opticalInputSub}</span>
              </div>

              <ImageUploader
                onAnalyze={handleAnalyze}
                isLoading={isLoading}
                selectedImage={selectedImage}
                onClear={handleClear}
              />
            </div>

            {/* Raspberry Pi GPIO Hardware & Environment Control */}
            <RaspberryPiPanel
              refreshTrigger={piRefreshTick}
              onPiCameraCapture={(imgBase64, mime) => handleAnalyze(imgBase64, mime, "[Raspberry Pi Camera]")}
            />

            {/* Previous Session History */}
            {history.length > 0 && (
              <div className="p-3.5 sm:p-5 rounded-xl bg-[#0d0f14] border border-white/10 shadow-xl space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-white/5">
                  <div className="flex items-center space-x-1.5 text-xs font-mono font-bold text-white uppercase tracking-wider">
                    <History className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{t.historyTitle} ({history.length})</span>
                  </div>
                  <button
                    onClick={clearHistory}
                    className="text-[10px] font-mono text-slate-500 hover:text-rose-400 flex items-center gap-1 transition uppercase min-h-[32px] px-1"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>{t.historyPurge}</span>
                  </button>
                </div>

                <div className="space-y-2">
                  {history.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setSelectedImage(item.image);
                        setAnalysisResult(item.result);
                        setError(null);
                        if (isMobile || isTablet) {
                          resultContainerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                        }
                      }}
                      className="w-full p-2.5 rounded-lg bg-[#050608] hover:bg-[#12151c] border border-white/5 hover:border-white/15 flex items-center space-x-3 transition text-left group min-h-[52px]"
                    >
                      <div className="w-11 h-11 rounded bg-[#0d0f14] overflow-hidden shrink-0 border border-white/10">
                        <img
                          src={item.image}
                          alt="Inspection History"
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-1 min-w-0 font-mono">
                        <div className="flex items-center space-x-1.5">
                          <span
                            className={`text-[9px] font-bold px-1.5 py-0.2 rounded uppercase ${
                              item.result.isMold
                                ? "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                                : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                            }`}
                          >
                            {item.result.isMold ? t.moldTag : t.stainTag}
                          </span>
                          <span className="text-[10px] font-bold text-slate-300">
                            {typeof item.result.humanRiskScore === "number"
                              ? item.result.humanRiskScore
                              : item.result.isMold
                              ? item.result.severityLevel === "CRITICAL"
                                ? 92
                                : item.result.severityLevel === "HIGH"
                                ? 78
                                : item.result.severityLevel === "MEDIUM"
                                ? 55
                                : 35
                              : 8}
                            /100 {t.riskHistoryLabel}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 truncate mt-0.5 group-hover:text-white font-sans">
                          {item.result.summaryVerdict}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Analysis Results or Loading View (7 cols on lg) */}
          <div ref={resultContainerRef} className="lg:col-span-7 space-y-4 sm:space-y-5 scroll-mt-20">
            {isLoading ? (
              /* Scanning & Analyzing Loading State */
              <div className="p-6 sm:p-12 rounded-xl bg-[#0d0f14] border border-white/10 shadow-2xl flex flex-col items-center justify-center text-center space-y-5 sm:space-y-6 min-h-[360px] sm:min-h-[420px]">
                <div className="relative">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-[#050608] border border-emerald-500/40 flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                    <Microscope className="w-7 h-7 sm:w-8 sm:h-8 text-emerald-400 animate-pulse" />
                  </div>
                  {!isReducedMotion && (
                    <div className="absolute -inset-2 rounded-2xl border border-dashed border-emerald-500/30 animate-spin" style={{ animationDuration: "6s" }} />
                  )}
                </div>

                <div className="space-y-2 max-w-md">
                  <h3 className="text-xs font-mono font-bold tracking-widest text-white uppercase flex items-center justify-center gap-2">
                    <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                    {t.loadingPipelineTitle}
                  </h3>
                  <p className="text-xs text-emerald-400 font-mono bg-emerald-500/10 px-3 py-1.5 rounded border border-emerald-500/20">
                    {loadingStage}
                  </p>
                </div>

                <div className="w-full max-w-xs space-y-2 text-left text-[11px] font-mono text-slate-400 pt-2">
                  <div className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    <span>{t.loadingChecking1}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    <span>{t.loadingChecking2}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    <span>{t.loadingChecking3}</span>
                  </div>
                </div>
              </div>
            ) : error ? (
              /* Error State */
              <div className="p-5 sm:p-6 rounded-xl bg-rose-500/5 border border-rose-500/30 shadow-xl space-y-3 font-sans">
                <div className="flex items-center space-x-2 text-rose-400 font-mono font-bold text-xs uppercase">
                  <AlertCircle className="w-4 h-4" />
                  <span>{t.analysisErrorTitle}</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed bg-[#050608] p-3 rounded-lg border border-white/5 font-mono">
                  {error}
                </p>
                <button
                  onClick={() => selectedImage && handleAnalyze(selectedImage, lastMimeType, lastCustomNotes)}
                  className="px-4 py-2.5 min-h-[44px] bg-rose-500 hover:bg-rose-400 text-slate-950 font-mono font-bold text-xs rounded uppercase tracking-wider shadow transition"
                >
                  {t.retryBtn}
                </button>
              </div>
            ) : analysisResult ? (
              /* Full Detailed Report & Follow-up Q&A */
              <div className="space-y-4 sm:space-y-5">
                <AnalysisReport result={analysisResult} selectedImage={selectedImage} />
                <ExpertChat previousAnalysis={analysisResult} selectedImage={selectedImage} />
              </div>
            ) : (
              /* Empty Standby Guide View */
              <div className="p-6 sm:p-12 rounded-xl bg-[#0d0f14] border border-white/10 shadow-xl flex flex-col items-center justify-center text-center space-y-4 sm:space-y-5 min-h-[360px] sm:min-h-[420px]">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-[#050608] border border-white/10 flex items-center justify-center text-slate-400">
                  <Microscope className="w-6 h-6 sm:w-7 sm:h-7 text-emerald-400" />
                </div>

                <div className="space-y-1.5 max-w-sm">
                  <h3 className="text-xs sm:text-sm font-mono font-bold text-white tracking-wider uppercase">
                    {t.standbyTitle}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-sans">
                    {t.standbySub}
                  </p>
                </div>

                {/* Workflow summary steps */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 w-full max-w-lg text-left font-mono text-[10px] pt-2">
                  <div className="p-2.5 sm:p-3 rounded-lg bg-[#050608] border border-white/5 space-y-1">
                    <span className="text-emerald-400 font-bold block uppercase">01. {t.standbyStep1Title}</span>
                    <p className="text-slate-400 text-[10px] font-sans">{t.standbyStep1Desc}</p>
                  </div>
                  <div className="p-2.5 sm:p-3 rounded-lg bg-[#050608] border border-white/5 space-y-1">
                    <span className="text-amber-400 font-bold block uppercase">02. {t.standbyStep2Title}</span>
                    <p className="text-slate-400 text-[10px] font-sans">{t.standbyStep2Desc}</p>
                  </div>
                  <div className="p-2.5 sm:p-3 rounded-lg bg-[#050608] border border-white/5 space-y-1">
                    <span className="text-emerald-400 font-bold block uppercase">03. {t.standbyStep3Title}</span>
                    <p className="text-slate-400 text-[10px] font-sans">{t.standbyStep3Desc}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-[#050608] py-4 text-center text-xs font-mono text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>{t.footerCopyright}</span>
          <button
            onClick={() => setIsCriteriaOpen(true)}
            className="text-emerald-400 hover:underline text-[11px] uppercase tracking-wider min-h-[36px] flex items-center"
          >
            {t.footerProtocolBtn}
          </button>
        </div>
      </footer>

      {/* Criteria Modal */}
      <CriteriaModal isOpen={isCriteriaOpen} onClose={() => setIsCriteriaOpen(false)} />

      {/* Global Microbe & Contaminant Encyclopedia Modal */}
      <MicrobeGuideModal
        isOpen={isMicrobeGuideOpen}
        onClose={() => setIsMicrobeGuideOpen(false)}
        analysisResult={analysisResult}
      />
    </div>
  );
}

export default function App() {
  return (
    <DeviceProvider>
      <LanguageProvider>
        <MoldVisionApp />
      </LanguageProvider>
    </DeviceProvider>
  );
}

