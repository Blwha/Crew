import React, { useState } from "react";
import {
  CheckCircle,
  AlertTriangle,
  HelpCircle,
  Microscope,
  Scale,
  ShieldCheck,
  Copy,
  Printer,
  ChevronDown,
  ChevronUp,
  Sparkles,
  ThermometerSun,
  ShieldAlert,
  Flame,
  Palette,
  Terminal,
  Download,
  FileText,
  CheckCircle2,
  Clock,
  FileCheck,
  Bug,
  Info
} from "lucide-react";
import { MoldAnalysisResult } from "../types";
import { useLanguage } from "../context/LanguageContext";
import { exportReportToTxt, ExportReportResult } from "../utils/reportExporter";
import { MicrobeGuideModal } from "./MicrobeGuideModal";

interface AnalysisReportProps {
  result: MoldAnalysisResult;
  selectedImage: string | null;
}

export const AnalysisReport: React.FC<AnalysisReportProps> = ({
  result,
}) => {
  const { language, t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [isExported, setIsExported] = useState(false);
  const [lastExportInfo, setLastExportInfo] = useState<ExportReportResult | null>(null);
  const [showNarrative, setShowNarrative] = useState(true);
  const [isMicrobeGuideOpen, setIsMicrobeGuideOpen] = useState(false);

  const handleExportTxt = () => {
    try {
      const exportInfo = exportReportToTxt({
        result,
        language,
        t,
      });
      setLastExportInfo(exportInfo);
      setIsExported(true);
      setTimeout(() => setIsExported(false), 3500);
    } catch (err) {
      console.error("Failed to export report:", err);
    }
  };

  const getVerdictStyle = () => {
    switch (result.classification) {
      case "MOLD_CONFIRMED":
        return {
          bg: "bg-[#0d0f14] border-rose-500/30",
          badge: "bg-rose-500/20 text-rose-400 border border-rose-500/40",
          titleColor: "text-rose-400",
          circleStroke: "text-rose-500 drop-shadow-[0_0_8px_rgba(244,63,94,0.6)]",
          label: t.verdictMoldConfirmed,
          icon: <Flame className="w-5 h-5 text-rose-500" />,
          actionText: t.actionRequiredMold,
        };
      case "MOLD_SUSPECTED":
        return {
          bg: "bg-[#0d0f14] border-amber-500/30",
          badge: "bg-amber-500/20 text-amber-400 border border-amber-500/40",
          titleColor: "text-amber-400",
          circleStroke: "text-amber-500 drop-shadow-[0_0_8px_rgba(245,158,11,0.6)]",
          label: t.verdictMoldSuspected,
          icon: <AlertTriangle className="w-5 h-5 text-amber-400" />,
          actionText: t.actionSuspectedMold,
        };
      case "SIMPLE_STAIN":
        return {
          bg: "bg-[#0d0f14] border-emerald-500/30",
          badge: "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40",
          titleColor: "text-emerald-400",
          circleStroke: "text-emerald-500 drop-shadow-[0_0_8px_rgba(16,185,129,0.6)]",
          label: t.verdictSimpleStain,
          icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
          actionText: t.actionCleanStain,
        };
      default:
        return {
          bg: "bg-[#0d0f14] border-blue-500/30",
          badge: "bg-blue-500/20 text-blue-400 border border-blue-500/40",
          titleColor: "text-blue-400",
          circleStroke: "text-blue-500 drop-shadow-[0_0_8px_rgba(59,130,246,0.6)]",
          label: t.verdictInconclusive,
          icon: <HelpCircle className="w-5 h-5 text-blue-400" />,
          actionText: t.actionInconclusive,
        };
    }
  };

  const getSeverityBadge = (level: string) => {
    switch (level) {
      case "CRITICAL":
        return <span className="px-2.5 py-0.5 rounded bg-red-500/20 text-red-400 border border-red-500/40 font-mono text-[10px] uppercase font-bold tracking-wider">{t.severityCritical}</span>;
      case "HIGH":
        return <span className="px-2.5 py-0.5 rounded bg-orange-500/20 text-orange-400 border border-orange-500/40 font-mono text-[10px] uppercase font-bold tracking-wider">{t.severityHigh}</span>;
      case "MEDIUM":
        return <span className="px-2.5 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/40 font-mono text-[10px] uppercase font-bold tracking-wider">{t.severityMedium}</span>;
      case "LOW":
        return <span className="px-2.5 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/40 font-mono text-[10px] uppercase font-bold tracking-wider">{t.severityLow}</span>;
      default:
        return <span className="px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-mono text-[10px] uppercase font-bold tracking-wider">{t.severityNominal}</span>;
    }
  };

  const riskScore = Math.max(
    0,
    Math.min(
      100,
      Math.round(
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
          : 8
      )
    )
  );

  const getRiskGaugeMeta = (score: number) => {
    if (score >= 80) {
      return {
        strokeClass: "text-rose-500 drop-shadow-[0_0_8px_rgba(244,63,94,0.65)]",
        badgeClass: "bg-rose-500/15 text-rose-300 border border-rose-500/30",
        tierLabel: t.riskTierCritical,
      };
    }
    if (score >= 60) {
      return {
        strokeClass: "text-orange-500 drop-shadow-[0_0_8px_rgba(249,115,22,0.6)]",
        badgeClass: "bg-orange-500/15 text-orange-300 border border-orange-500/30",
        tierLabel: t.riskTierHigh,
      };
    }
    if (score >= 35) {
      return {
        strokeClass: "text-amber-500 drop-shadow-[0_0_8px_rgba(245,158,11,0.6)]",
        badgeClass: "bg-amber-500/15 text-amber-300 border border-amber-500/30",
        tierLabel: t.riskTierModerate,
      };
    }
    if (score >= 15) {
      return {
        strokeClass: "text-sky-400 drop-shadow-[0_0_8px_rgba(56,189,248,0.5)]",
        badgeClass: "bg-sky-500/15 text-sky-300 border border-sky-500/30",
        tierLabel: t.riskTierLow,
      };
    }
    return {
      strokeClass: "text-emerald-500 drop-shadow-[0_0_8px_rgba(16,185,129,0.6)]",
      badgeClass: "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30",
      tierLabel: t.riskTierSafe,
    };
  };

  const riskMeta = getRiskGaugeMeta(riskScore);

  const handleCopySummary = () => {
    const summaryText = `[${t.appTitle} Report]
- Classification: ${result.classification}
- Verdict: ${result.summaryVerdict}
- ${t.riskGaugeLabel}: ${riskScore}/100 (${riskMeta.tierLabel})
- Severity: ${result.severityLevel}
- Taxon Estimate: ${result.moldTypeEstimate}

[1. ${t.step01Title}]
- Texture: ${result.visualEvidence.texture}
- Pattern: ${result.visualEvidence.pattern}
- Hyphae/Mycelium: ${result.visualEvidence.myceliumPresent ? t.hyphaePositive + " (" + result.visualEvidence.myceliumDescription + ")" : t.hyphaeNegative}
- Chromatic Spectrum: ${result.visualEvidence.colors.join(", ")}

[2. ${t.step02Title}]
- Distinguishing Reason: ${result.differentialDiagnosis.distinguishingReason}
- Smooth/Linear: ${result.differentialDiagnosis.isSmoothOrLinear ? t.trueStain : t.falseOrganic}

[3. ${t.remediationProtocolTitle}]
${result.actionPlan.map((action, i) => `${i + 1}. ${action}`).join("\n")}`;

    navigator.clipboard.writeText(summaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const verdictStyle = getVerdictStyle();
  const circumference = 2 * Math.PI * 44;
  const strokeOffset = circumference - (circumference * riskScore) / 100;

  return (
    <div id="mold-analysis-report" className="space-y-5 animate-fadeIn font-sans">
      {/* 1. Main Bio-Morphological Analysis & Circular Human/Life Risk HUD */}
      <div className={`p-5 sm:p-6 rounded-xl border ${verdictStyle.bg} shadow-2xl relative overflow-hidden backdrop-blur-md`}>
        {/* Top indicator bar */}
        <div className="flex items-center justify-between pb-4 border-b border-white/5">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <h2 className="text-[11px] font-mono tracking-[0.2em] uppercase text-white/70">
              {t.reportTitle}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Contaminant / Microbe Encyclopedia Button */}
            <button
              onClick={() => setIsMicrobeGuideOpen(true)}
              className="px-3 py-1.5 rounded-lg border text-xs font-mono font-bold tracking-wider flex items-center space-x-1.5 transition active:scale-95 bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border-cyan-500/40 hover:border-cyan-400 shadow-sm"
              title={t.microbeGuideBtn}
            >
              <Bug className="w-3.5 h-3.5 text-cyan-400" />
              <span>{t.microbeGuideBtn}</span>
            </button>

            {/* Primary Action: 리포트 내보내기 (.txt) */}
            <button
              onClick={handleExportTxt}
              className={`px-3 py-1.5 rounded-lg border text-xs font-mono font-bold tracking-wider flex items-center space-x-1.5 transition active:scale-95 shadow-lg ${
                isExported
                  ? "bg-emerald-500 text-slate-950 border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.4)]"
                  : "bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border-emerald-500/40 hover:border-emerald-400"
              }`}
              title={t.exportTxtBtn}
            >
              {isExported ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-slate-950" />
              ) : (
                <Download className="w-3.5 h-3.5 text-emerald-400" />
              )}
              <span>{isExported ? t.exportTxtDone : t.exportTxtBtn}</span>
            </button>

            {/* Secondary Action: 요약 복사 */}
            <button
              onClick={handleCopySummary}
              className="px-2.5 py-1.5 rounded-lg bg-[#0a0c10] hover:bg-slate-800 text-slate-300 border border-white/10 text-[11px] font-mono tracking-wider flex items-center space-x-1.5 transition active:scale-95"
              title={t.copySummaryBtn}
            >
              <Copy className="w-3.5 h-3.5 text-slate-400" />
              <span>{copied ? t.copiedBtn : t.copySummaryBtn}</span>
            </button>

            {/* Print */}
            <button
              onClick={handlePrint}
              className="px-2.5 py-1.5 rounded-lg bg-[#0a0c10] hover:bg-slate-800 text-slate-300 border border-white/10 text-[11px] font-mono tracking-wider hidden sm:flex items-center space-x-1.5 transition active:scale-95"
              title={t.printBtn}
            >
              <Printer className="w-3.5 h-3.5 text-slate-400" />
              <span>{t.printBtn}</span>
            </button>
          </div>
        </div>

        {/* Live Export Status Toast Banner */}
        {lastExportInfo && (
          <div className="mt-3 p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 font-mono text-[11px] flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 animate-fadeIn">
            <div className="flex items-center space-x-2">
              <FileCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <div className="truncate">
                <span className="text-white font-bold">{lastExportInfo.fileName}</span>
                <span className="text-emerald-400/80 ml-2 hidden sm:inline">({t.exportSuccessToast})</span>
              </div>
            </div>
            <div className="flex items-center space-x-3 text-[10px] text-slate-400 shrink-0">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3 text-slate-500" />
                {lastExportInfo.timestampStr}
              </span>
              <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
                {lastExportInfo.logId}
              </span>
            </div>
          </div>
        )}

        {/* Core Verdict Display + Circular Confidence Gauge */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center pt-5">
          {/* Left Verdict Information */}
          <div className="md:col-span-8 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`px-2.5 py-0.5 rounded font-mono text-[10px] tracking-wider uppercase font-bold ${verdictStyle.badge}`}>
                {verdictStyle.label}
              </span>
              {getSeverityBadge(result.severityLevel)}
            </div>

            <div>
              <h3 className={`text-xl sm:text-2xl font-bold tracking-tight ${verdictStyle.titleColor} flex items-center gap-2`}>
                {verdictStyle.icon}
                {result.summaryVerdict}
              </h3>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mt-1.5 font-mono">
                <span>
                  {t.taxonEstimateLabel} <strong className="text-slate-200">{result.moldTypeEstimate}</strong> | {t.substrateLabel} <span className="text-slate-300">{result.visualEvidence.surfaceContext}</span>
                </span>
                <button
                  onClick={() => setIsMicrobeGuideOpen(true)}
                  className="px-2 py-0.5 rounded bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/30 text-[10px] font-mono flex items-center gap-1 transition active:scale-95 shadow-sm"
                  title={t.inspectMicrobeBtn}
                >
                  <Info className="w-3 h-3 text-cyan-400" />
                  <span>{t.inspectMicrobeBtn}</span>
                </button>
              </div>
            </div>

            {/* Quick Diagnostic Callout */}
            <div className="p-3 bg-white/[0.02] border border-white/5 rounded-lg text-xs leading-relaxed">
              <p className="text-slate-300 italic text-[11px]">
                "{result.differentialDiagnosis.distinguishingReason}"
              </p>
            </div>
          </div>

          {/* Right Circular Human & Daily Life Risk Gauge */}
          <div className="md:col-span-4 flex flex-col items-center justify-center p-4 bg-[#050608]/80 border border-white/10 rounded-xl">
            <div className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-2">
              {t.riskGaugeLabel}
            </div>
            <div className="relative">
              <svg className="w-24 h-24 transform -rotate-90">
                <circle
                  cx="48"
                  cy="48"
                  r="44"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="transparent"
                  className="text-white/5"
                />
                <circle
                  cx="48"
                  cy="48"
                  r="44"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="transparent"
                  strokeDasharray={circumference.toString()}
                  strokeDashoffset={strokeOffset.toString()}
                  className={`${riskMeta.strokeClass} transition-all duration-1000 ease-out`}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
                <span className="text-2xl font-bold font-mono text-white tracking-tighter">
                  {riskScore}
                </span>
                <span className="text-[9px] text-slate-500 font-mono tracking-widest mt-0.5">
                  / 100
                </span>
              </div>
            </div>
            <div className="text-center mt-3 space-y-1.5">
              <div className={`inline-block px-2 py-0.5 rounded text-[10px] font-mono font-semibold ${riskMeta.badgeClass}`}>
                {riskMeta.tierLabel}
              </div>
              <div className={`text-xs font-mono font-bold tracking-[0.15em] uppercase ${verdictStyle.titleColor}`}>
                {result.isMold ? t.moldDetectedStatus : t.stainDetectedStatus}
              </div>
              <div className="text-[9px] text-slate-500 font-mono uppercase tracking-wider">
                {verdictStyle.actionText}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Step 1 & Step 2 Rigorous Criteria Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Step 1: 시각적 증거 (Visual Evidence) */}
        <div className="p-5 rounded-xl bg-[#0d0f14] border border-white/10 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/5">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 rounded bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/40 font-mono font-bold text-[10px]">
                01
              </div>
              <h3 className="text-xs font-mono font-bold tracking-widest text-white uppercase flex items-center gap-1.5">
                <Microscope className="w-3.5 h-3.5 text-emerald-400" />
                {t.step01Title}
              </h3>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400 border border-white/5">
              {t.step01Sub}
            </span>
          </div>

          <div className="space-y-3 text-xs">
            {/* Texture Bar & Specs */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[11px] font-mono">
                <span className="text-slate-400 uppercase">{t.surfaceTextureLabel}</span>
                <span className="text-emerald-400 font-medium">{result.visualEvidence.texture}</span>
              </div>
              <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                <div className="w-[88%] h-full bg-emerald-500" />
              </div>
            </div>

            {/* Pattern Bar & Specs */}
            <div className="flex justify-between text-[11px] font-mono">
              <span className="text-slate-400 uppercase">{t.colonyPatternLabel}</span>
              <span className="text-emerald-400 font-medium">{result.visualEvidence.pattern}</span>
            </div>
            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
              <div className="w-[94%] h-full bg-emerald-500" />
            </div>

            {/* Mycelium Check */}
            <div className={`p-3 rounded-lg border space-y-1 ${
              result.visualEvidence.myceliumPresent
                ? "bg-rose-500/5 border-rose-500/20 text-rose-300"
                : "bg-white/[0.02] border-white/5 text-slate-300"
            }`}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold flex items-center gap-1.5 uppercase">
                  {t.hyphaeScanLabel}
                </span>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase ${
                  result.visualEvidence.myceliumPresent
                    ? "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                    : "bg-white/5 text-slate-400 border border-white/5"
                }`}>
                  {result.visualEvidence.myceliumPresent ? t.hyphaePositive : t.hyphaeNegative}
                </span>
              </div>
              <p className="text-[11px] leading-relaxed pt-0.5 font-mono text-slate-400">
                {result.visualEvidence.myceliumDescription}
              </p>
            </div>

            {/* Chromatic Spectrum */}
            <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5 space-y-1.5">
              <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1 uppercase">
                <Palette className="w-3 h-3 text-emerald-400" />
                {t.chromaticProfileLabel}
              </span>
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {result.visualEvidence.colors.map((color, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded bg-black/60 text-slate-300 border border-white/10 text-[10px] font-mono"
                  >
                    {color}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Step 2: 단순 얼룩 비교 검증 (Differential Diagnosis) */}
        <div className="p-5 rounded-xl bg-[#0d0f14] border border-white/10 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/5">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 rounded bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/40 font-mono font-bold text-[10px]">
                02
              </div>
              <h3 className="text-xs font-mono font-bold tracking-widest text-white uppercase flex items-center gap-1.5">
                <Scale className="w-3.5 h-3.5 text-amber-400" />
                {t.step02Title}
              </h3>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-amber-400 border border-white/5">
              {t.step02Sub}
            </span>
          </div>

          <div className="space-y-3 text-xs">
            {/* Decisive Differential Reason */}
            <div className="p-3 bg-amber-500/5 border border-amber-500/20 rounded-lg space-y-1">
              <span className="text-amber-400 font-mono text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-400" />
                {t.decisiveRationaleLabel}
              </span>
              <p className="text-slate-300 leading-relaxed text-xs">
                {result.differentialDiagnosis.distinguishingReason}
              </p>
            </div>

            {/* Smooth / Linear check */}
            <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5 flex items-center justify-between font-mono text-[11px]">
              <span className="text-slate-400">{t.smoothLinearLabel}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                result.differentialDiagnosis.isSmoothOrLinear
                  ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                  : "bg-white/5 text-slate-400 border border-white/5"
              }`}>
                {result.differentialDiagnosis.isSmoothOrLinear ? t.trueStain : t.falseOrganic}
              </span>
            </div>

            {/* Differential Items Matrix */}
            <div className="space-y-1 font-mono text-[10px]">
              <div className="flex justify-between border-b border-white/5 py-1">
                <span className="text-slate-400">{t.limescaleLabel}</span>
                <span className="text-slate-200">{result.differentialDiagnosis.watermarkOrLimescalePossibility}</span>
              </div>
              <div className="flex justify-between border-b border-white/5 py-1">
                <span className="text-slate-400">{t.foodSpillLabel}</span>
                <span className="text-slate-200">{result.differentialDiagnosis.foodOrSpillPossibility}</span>
              </div>
              <div className="flex justify-between border-b border-white/5 py-1">
                <span className="text-slate-400">{t.scratchLabel}</span>
                <span className="text-slate-200">{result.differentialDiagnosis.scratchOrShadowPossibility}</span>
              </div>
              <div className="flex justify-between border-b border-white/5 py-1">
                <span className="text-slate-400">{t.dustLintLabel}</span>
                <span className="text-slate-200">{result.differentialDiagnosis.dustOrFiberPossibility}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Comprehensive Narrative Opinion */}
      <div className="p-5 rounded-xl bg-[#0d0f14] border border-white/10 shadow-xl space-y-3">
        <button
          type="button"
          onClick={() => setShowNarrative(!showNarrative)}
          className="w-full flex items-center justify-between text-left group"
        >
          <div className="flex items-center space-x-2">
            <div className="p-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Terminal className="w-3.5 h-3.5" />
            </div>
            <h3 className="text-xs font-mono font-bold tracking-widest uppercase text-white group-hover:text-emerald-300 transition">
              {t.expertNarrativeTitle}
            </h3>
          </div>
          {showNarrative ? (
            <ChevronUp className="w-4 h-4 text-slate-500" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-500" />
          )}
        </button>

        {showNarrative && (
          <div className="pt-2 text-xs text-slate-300 leading-relaxed border-t border-white/5">
            <p className="whitespace-pre-line bg-[#050608] p-4 rounded-lg border border-white/5 font-sans leading-relaxed text-slate-300">
              {result.analysisNarrative}
            </p>
          </div>
        )}
      </div>

      {/* 4. Action Guidance & Environmental Management */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Action Plan */}
        <div className="p-5 rounded-xl bg-[#0d0f14] border border-white/10 shadow-xl space-y-3">
          <div className="flex items-center space-x-2 pb-2 border-b border-white/5">
            <ShieldAlert className="w-4 h-4 text-rose-400" />
            <h4 className="text-xs font-mono font-bold tracking-widest text-white uppercase">
              {t.remediationProtocolTitle}
            </h4>
          </div>
          <ol className="space-y-2 text-xs">
            {result.actionPlan.map((action, idx) => (
              <li key={idx} className="flex items-start space-x-2.5 p-2.5 rounded-lg bg-[#050608] border border-white/5">
                <span className="w-4 h-4 rounded bg-rose-500/20 text-rose-400 font-mono font-bold flex items-center justify-center shrink-0 text-[10px]">
                  0{idx + 1}
                </span>
                <span className="text-slate-300 leading-relaxed">{action}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Prevention Tips */}
        <div className="p-5 rounded-xl bg-[#0d0f14] border border-white/10 shadow-xl space-y-3">
          <div className="flex items-center space-x-2 pb-2 border-b border-white/5">
            <ThermometerSun className="w-4 h-4 text-emerald-400" />
            <h4 className="text-xs font-mono font-bold tracking-widest text-white uppercase">
              {t.environmentalControlTitle}
            </h4>
          </div>
          <ul className="space-y-2 text-xs">
            {result.preventionTips.map((tip, idx) => (
              <li key={idx} className="flex items-start space-x-2.5 p-2.5 rounded-lg bg-[#050608] border border-white/5">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-slate-300 leading-relaxed">{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Microbial Encyclopedia & Contaminant Guide Modal */}
      <MicrobeGuideModal
        isOpen={isMicrobeGuideOpen}
        onClose={() => setIsMicrobeGuideOpen(false)}
        analysisResult={result}
      />
    </div>
  );
};
