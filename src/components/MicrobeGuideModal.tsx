import React, { useState, useMemo } from "react";
import {
  X,
  Bug,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Droplets,
  Microscope,
  Info,
  Search,
  CheckCircle2,
  AlertTriangle,
  Flame,
  Layers,
  HelpCircle,
  ChevronRight,
  Filter
} from "lucide-react";
import { MoldAnalysisResult } from "../types";
import { useLanguage } from "../context/LanguageContext";
import {
  CONTAMINANTS_DATABASE,
  ContaminantInfo,
  findMatchingContaminant
} from "../data/microbeDatabase";

interface MicrobeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  analysisResult?: MoldAnalysisResult | null;
}

export const MicrobeGuideModal: React.FC<MicrobeGuideModalProps> = ({
  isOpen,
  onClose,
  analysisResult
}) => {
  const { language, t } = useLanguage();
  const isKorean = language === "ko";

  // Selected category filter
  const [selectedCategory, setSelectedCategory] = useState<"all" | "mold" | "bacteria" | "stain">("all");
  // Search query
  const [searchQuery, setSearchQuery] = useState("");

  // Determine initially matched contaminant if analysisResult is present
  const matchedContaminant = useMemo(() => {
    if (!analysisResult) return null;
    return findMatchingContaminant(
      analysisResult.moldTypeEstimate,
      analysisResult.isMold,
      analysisResult.classification
    );
  }, [analysisResult]);

  // Selected item for expanded view
  const [selectedItem, setSelectedItem] = useState<ContaminantInfo | null>(() => {
    return matchedContaminant || CONTAMINANTS_DATABASE[0];
  });

  // Keep selected item in sync when modal opens or result changes
  React.useEffect(() => {
    if (matchedContaminant) {
      setSelectedItem(matchedContaminant);
    }
  }, [matchedContaminant, isOpen]);

  // Filter list based on category & search
  const filteredList = useMemo(() => {
    return CONTAMINANTS_DATABASE.filter(item => {
      if (selectedCategory !== "all" && item.category !== selectedCategory) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const nameKo = item.name.ko.toLowerCase();
        const nameEn = item.name.en.toLowerCase();
        const sci = item.scientificName.toLowerCase();
        const hab = item.commonHabitats.ko.toLowerCase() + item.commonHabitats.en.toLowerCase();
        return nameKo.includes(q) || nameEn.includes(q) || sci.includes(q) || hab.includes(q);
      }
      return true;
    });
  }, [selectedCategory, searchQuery]);

  if (!isOpen) return null;

  const getDangerBadge = (level: ContaminantInfo["dangerLevel"]) => {
    switch (level) {
      case "CRITICAL":
        return {
          bg: "bg-rose-500/15 border-rose-500/30 text-rose-400",
          icon: ShieldAlert,
          label: isKorean ? "극위험 독소" : "CRITICAL HAZARD"
        };
      case "HIGH":
        return {
          bg: "bg-orange-500/15 border-orange-500/30 text-orange-400",
          icon: AlertTriangle,
          label: isKorean ? "고위험 알레르겐" : "HIGH RISK"
        };
      case "MEDIUM":
        return {
          bg: "bg-amber-500/15 border-amber-500/30 text-amber-400",
          icon: Info,
          label: isKorean ? "중등도 위험" : "MODERATE RISK"
        };
      case "LOW":
        return {
          bg: "bg-blue-500/15 border-blue-500/30 text-blue-400",
          icon: Sparkles,
          label: isKorean ? "저위험 생물막" : "LOW RISK"
        };
      case "SAFE":
      default:
        return {
          bg: "bg-emerald-500/15 border-emerald-500/30 text-emerald-400",
          icon: ShieldCheck,
          label: isKorean ? "비생물성 안전" : "SAFE / INORGANIC"
        };
    }
  };

  const getCategoryLabel = (cat: "mold" | "bacteria" | "stain") => {
    if (cat === "mold") return isKorean ? "곰팡이 (진균류)" : "Mold (Fungi)";
    if (cat === "bacteria") return isKorean ? "세균 (박테리아)" : "Bacteria / Biofilm";
    return isKorean ? "비생물성 생활 얼룩" : "Inorganic Stain";
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#050608]/85 backdrop-blur-md animate-fadeIn font-sans">
      <div className="bg-[#0d0f14] border border-white/15 rounded-2xl max-w-4xl w-full h-[90vh] max-h-[780px] shadow-2xl relative flex flex-col overflow-hidden text-slate-300">
        
        {/* Top Modal Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 bg-[#08090d]/80 shrink-0">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 shadow-inner">
              <Bug className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm sm:text-base font-mono font-bold tracking-wider text-white uppercase">
                  {isKorean ? "곰팡이 · 세균 · 얼룩 오염원 정밀 백과 도감" : "Mold, Bacteria & Stain Microbial Encyclopedia"}
                </h2>
                <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-[10px] font-mono font-bold uppercase">
                  v2.8
                </span>
              </div>
              <p className="text-xs text-slate-400 font-sans mt-0.5">
                {isKorean
                  ? "사진에서 발견된 오염원과 주요 곰팡이/세균/얼룩의 생태, 유해성, 전문 제거 가이드"
                  : "Taxonomic habitat, health risks, morphology, and eradication guidelines"}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition active:scale-95"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current Image Match Banner (If analysis exists) */}
        {matchedContaminant && analysisResult && (
          <div className="px-5 py-3 bg-emerald-950/30 border-b border-emerald-500/20 shrink-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex items-center space-x-2.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
                {isKorean ? "현재 사진 분석 결과 매칭 오염원:" : "Detected in Current Scan:"}
              </span>
              <span className="text-xs font-bold text-white bg-emerald-500/20 px-2 py-0.5 rounded border border-emerald-500/30">
                {isKorean ? matchedContaminant.name.ko : matchedContaminant.name.en}
              </span>
              <span className="text-[11px] font-mono text-slate-400 italic hidden md:inline">
                ({matchedContaminant.scientificName})
              </span>
            </div>

            <button
              onClick={() => setSelectedItem(matchedContaminant)}
              className="self-start sm:self-auto px-2.5 py-1 rounded bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-[11px] font-mono font-bold tracking-wider uppercase transition shadow active:scale-95 flex items-center gap-1"
            >
              <span>{isKorean ? "검출 균종 세부정보 열람" : "View Detected Profile"}</span>
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        )}

        {/* Search & Category Filter Toolbar */}
        <div className="px-5 py-3 border-b border-white/5 bg-[#0a0c10] shrink-0 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          {/* Category Tabs */}
          <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none font-mono text-xs">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-3 py-1.5 rounded-lg transition whitespace-nowrap ${
                selectedCategory === "all"
                  ? "bg-white/15 text-white font-bold border border-white/20"
                  : "bg-[#050608] text-slate-400 hover:text-white border border-white/5"
              }`}
            >
              {isKorean ? "전체 보기" : "All"} ({CONTAMINANTS_DATABASE.length})
            </button>
            <button
              onClick={() => setSelectedCategory("mold")}
              className={`px-3 py-1.5 rounded-lg transition whitespace-nowrap flex items-center gap-1.5 ${
                selectedCategory === "mold"
                  ? "bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/40"
                  : "bg-[#050608] text-slate-400 hover:text-emerald-400 border border-white/5"
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              {isKorean ? "실내 곰팡이" : "Molds"}
            </button>
            <button
              onClick={() => setSelectedCategory("bacteria")}
              className={`px-3 py-1.5 rounded-lg transition whitespace-nowrap flex items-center gap-1.5 ${
                selectedCategory === "bacteria"
                  ? "bg-rose-500/20 text-rose-300 font-bold border border-rose-500/40"
                  : "bg-[#050608] text-slate-400 hover:text-rose-400 border border-white/5"
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
              {isKorean ? "세균/박테리아" : "Bacteria"}
            </button>
            <button
              onClick={() => setSelectedCategory("stain")}
              className={`px-3 py-1.5 rounded-lg transition whitespace-nowrap flex items-center gap-1.5 ${
                selectedCategory === "stain"
                  ? "bg-amber-500/20 text-amber-300 font-bold border border-amber-500/40"
                  : "bg-[#050608] text-slate-400 hover:text-amber-400 border border-white/5"
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              {isKorean ? "생활 얼룩/물때" : "Stains"}
            </button>
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-60">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={isKorean ? "균종, 증상, 서식지 검색..." : "Search species, habit..."}
              className="w-full bg-[#050608] border border-white/10 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/60 transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Modal Main Body: Master-Detail Layout */}
        <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-white/10 overflow-hidden">
          
          {/* Left Column: Contaminant List (5 cols on md) */}
          <div className="md:col-span-5 flex flex-col h-full overflow-hidden bg-[#0a0c10]/50">
            <div className="p-3 text-[11px] font-mono text-slate-500 uppercase tracking-wider border-b border-white/5 flex items-center justify-between">
              <span>{isKorean ? "오염원 목록" : "Contaminants"} ({filteredList.length})</span>
              <span>{isKorean ? "클릭하여 상세 정보" : "Select to inspect"}</span>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {filteredList.map(item => {
                const isSelected = selectedItem?.id === item.id;
                const isMatched = matchedContaminant?.id === item.id;
                const danger = getDangerBadge(item.dangerLevel);
                const DangerIcon = danger.icon;

                return (
                  <button
                    key={item.id}
                    onClick={() => setSelectedItem(item)}
                    className={`w-full p-3 rounded-xl border text-left transition relative flex flex-col space-y-1.5 ${
                      isSelected
                        ? "bg-[#141824] border-emerald-500/60 shadow-lg ring-1 ring-emerald-500/30"
                        : "bg-[#050608] hover:bg-[#0e1117] border-white/5 hover:border-white/15"
                    }`}
                  >
                    {isMatched && (
                      <div className="absolute top-2 right-2 flex items-center space-x-1 px-1.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[9px] font-mono font-bold uppercase">
                        <CheckCircle2 className="w-2.5 h-2.5" />
                        <span>{isKorean ? "검출 일치" : "MATCH"}</span>
                      </div>
                    )}

                    <div className="flex items-center space-x-2">
                      <span
                        className={`px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase border ${
                          item.category === "mold"
                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                            : item.category === "bacteria"
                            ? "bg-rose-500/10 text-rose-400 border-rose-500/20"
                            : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                        }`}
                      >
                        {getCategoryLabel(item.category)}
                      </span>

                      <span className={`px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase border flex items-center gap-1 ${danger.bg}`}>
                        <DangerIcon className="w-2.5 h-2.5" />
                        {danger.label}
                      </span>
                    </div>

                    <div className="font-bold text-xs text-white">
                      {isKorean ? item.name.ko : item.name.en}
                    </div>

                    <div className="text-[11px] font-mono text-slate-400 italic truncate">
                      {item.scientificName}
                    </div>

                    <div className="text-[11px] text-slate-400 line-clamp-1">
                      {isKorean ? item.commonHabitats.ko : item.commonHabitats.en}
                    </div>
                  </button>
                );
              })}

              {filteredList.length === 0 && (
                <div className="text-center py-10 text-slate-500 text-xs font-mono">
                  {isKorean ? "검색 결과가 없습니다." : "No matching contaminants found."}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Detailed Profile of Selected Contaminant (7 cols on md) */}
          <div className="md:col-span-7 flex flex-col h-full overflow-hidden bg-[#0d0f14]">
            {selectedItem ? (
              <div className="flex-1 overflow-y-auto p-5 space-y-5">
                
                {/* Header of Selected Item */}
                <div className="p-4 rounded-xl bg-[#050608] border border-white/10 shadow-inner space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase border ${
                            selectedItem.category === "mold"
                              ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/25"
                              : selectedItem.category === "bacteria"
                              ? "bg-rose-500/10 text-rose-400 border-rose-500/25"
                              : "bg-amber-500/10 text-amber-400 border-amber-500/25"
                          }`}
                        >
                          {getCategoryLabel(selectedItem.category)}
                        </span>
                        <h3 className="text-base sm:text-lg font-bold text-white tracking-wide">
                          {isKorean ? selectedItem.name.ko : selectedItem.name.en}
                        </h3>
                      </div>
                      <div className="text-xs font-mono text-emerald-400 italic">
                        {selectedItem.scientificName}
                      </div>
                    </div>

                    {/* Danger level badge */}
                    {(() => {
                      const danger = getDangerBadge(selectedItem.dangerLevel);
                      const DangerIcon = danger.icon;
                      return (
                        <div className={`px-3 py-1.5 rounded-lg border flex items-center space-x-1.5 font-mono text-xs font-bold ${danger.bg}`}>
                          <DangerIcon className="w-4 h-4" />
                          <span>{danger.label}</span>
                        </div>
                      );
                    })()}
                  </div>

                  {/* Core Distinguishing Feature Highlight */}
                  <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 font-sans leading-relaxed flex items-start space-x-2">
                    <Sparkles className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-white mr-1">
                        {isKorean ? "[결정적 감별 포인트]" : "[Distinguishing Trait]"}
                      </span>
                      {isKorean ? selectedItem.distinguishingFeatures.ko : selectedItem.distinguishingFeatures.en}
                    </div>
                  </div>
                </div>

                {/* 1. Visual & Morphological Characteristics */}
                <div className="p-4 rounded-xl bg-[#050608] border border-white/5 space-y-3">
                  <div className="flex items-center space-x-2 text-xs font-mono font-bold text-white uppercase tracking-wider">
                    <Microscope className="w-4 h-4 text-emerald-400" />
                    <span>{isKorean ? "1. 시각적 형태 및 질감 특성" : "1. Visual & Morphological Characteristics"}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-3 rounded-lg bg-[#0d0f14] border border-white/5 space-y-1">
                      <span className="text-[10px] font-mono text-slate-500 uppercase block">
                        {isKorean ? "표면 입체 질감" : "Surface Texture"}
                      </span>
                      <p className="text-slate-300">
                        {isKorean ? selectedItem.visualCharacteristics.texture.ko : selectedItem.visualCharacteristics.texture.en}
                      </p>
                    </div>

                    <div className="p-3 rounded-lg bg-[#0d0f14] border border-white/5 space-y-1">
                      <span className="text-[10px] font-mono text-slate-500 uppercase block">
                        {isKorean ? "군집 형성 및 번식 패턴" : "Growth Pattern"}
                      </span>
                      <p className="text-slate-300">
                        {isKorean ? selectedItem.visualCharacteristics.growthPattern.ko : selectedItem.visualCharacteristics.growthPattern.en}
                      </p>
                    </div>
                  </div>

                  {/* Typical Color Palette */}
                  <div className="pt-1 flex items-center space-x-2 text-xs">
                    <span className="text-[10px] font-mono text-slate-500 uppercase">
                      {isKorean ? "대표 발색 스펙트럼:" : "Color Profile:"}
                    </span>
                    <div className="flex items-center space-x-1.5">
                      {selectedItem.visualCharacteristics.colorRange.map((color, idx) => (
                        <div
                          key={idx}
                          className="w-4 h-4 rounded-full border border-white/30 shadow-sm"
                          style={{ backgroundColor: color }}
                          title={color}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* 2. Habitats & Environmental Triggers */}
                <div className="p-4 rounded-xl bg-[#050608] border border-white/5 space-y-2">
                  <div className="flex items-center space-x-2 text-xs font-mono font-bold text-white uppercase tracking-wider">
                    <Layers className="w-4 h-4 text-cyan-400" />
                    <span>{isKorean ? "2. 주요 발생 서식처 및 환경 조건" : "2. Common Habitats & Substrates"}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {isKorean ? selectedItem.commonHabitats.ko : selectedItem.commonHabitats.en}
                  </p>
                </div>

                {/* 3. Health & Toxicity Risks */}
                <div className="p-4 rounded-xl bg-[#050608] border border-white/5 space-y-2">
                  <div className="flex items-center space-x-2 text-xs font-mono font-bold text-rose-400 uppercase tracking-wider">
                    <ShieldAlert className="w-4 h-4 text-rose-400" />
                    <span>{isKorean ? "3. 인체 유해성 및 호흡기 영향" : "3. Health Risks & Toxicity"}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {isKorean ? selectedItem.healthImpact.ko : selectedItem.healthImpact.en}
                  </p>
                </div>

                {/* 4. Chemical Removal & Remediation Protocol */}
                <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/20 space-y-3">
                  <div className="flex items-center space-x-2 text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
                    <Flame className="w-4 h-4 text-emerald-400" />
                    <span>{isKorean ? "4. 전문 제거 및 약제 방제 지침" : "4. Eradication & Chemical Protocol"}</span>
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed font-mono">
                    {isKorean ? selectedItem.removalProtocol.ko : selectedItem.removalProtocol.en}
                  </p>
                </div>

                {/* 5. Prevention Advice */}
                <div className="p-4 rounded-xl bg-[#050608] border border-white/5 space-y-2">
                  <div className="flex items-center space-x-2 text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
                    <CheckCircle2 className="w-4 h-4 text-amber-400" />
                    <span>{isKorean ? "5. 재발 방지 및 실내 환경 관리" : "5. Prevention & Humidity Control"}</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {isKorean ? selectedItem.preventionAdvice.ko : selectedItem.preventionAdvice.en}
                  </p>
                </div>

              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center p-8 text-center text-slate-500 font-mono text-xs">
                {isKorean ? "좌측 목록에서 오염원을 선택해주세요." : "Select an item to view full microbial details."}
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3 border-t border-white/10 bg-[#08090d] shrink-0 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <div className="flex items-center space-x-2">
            <Info className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden sm:inline">
              {isKorean ? "본 도감은 실내 환경 미생물학 기준을 기반으로 제작되었습니다." : "Based on indoor microbiological & building hygiene guidelines."}
            </span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-mono text-xs uppercase tracking-wider transition active:scale-95"
          >
            {isKorean ? "닫기" : "Close"}
          </button>
        </div>

      </div>
    </div>
  );
};
