import React, { useState, useRef, useEffect } from "react";
import { HelpCircle, Activity, Globe, Check, ChevronDown, Smartphone, Tablet, Monitor, Bug } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useDevice } from "../context/DeviceContext";

interface HeaderProps {
  onOpenCriteria: () => void;
  onOpenMicrobeGuide?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenCriteria, onOpenMicrobeGuide }) => {
  const { language, setLanguage, t, supportedLanguages, currentLanguageOption } = useLanguage();
  const { deviceType, isMobile, isTablet, isDesktop } = useDevice();
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setIsLangMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="border-b border-white/5 bg-[#0a0c10]/95 backdrop-blur-md sticky top-0 z-40 select-none">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between">
        {/* Brand & System Status */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="w-7 h-7 sm:w-8 h-8 rounded-md bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center shadow-[0_0_12px_rgba(16,185,129,0.3)]">
            <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_8px_#34d399]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <h1 className="text-xs sm:text-sm font-bold tracking-[0.15em] sm:tracking-[0.2em] text-white uppercase font-mono truncate max-w-[140px] sm:max-w-none">
                {t.appTitle}
              </h1>
              <span className="text-[9px] sm:text-[10px] px-1.5 py-0.2 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-mono tracking-wider">
                v3.7
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[9px] sm:text-[10px] font-mono tracking-wider">
              {/* Device Profile Indicator */}
              <span className="text-emerald-400/90 flex items-center gap-1">
                {isMobile ? (
                  <Smartphone className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-400" />
                ) : isTablet ? (
                  <Tablet className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-400" />
                ) : (
                  <Monitor className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-400" />
                )}
                <span>
                  {isMobile ? t.deviceMobileBadge : isTablet ? t.deviceTabletBadge : t.deviceDesktopBadge}
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* Desktop-Only Telemetry Status Indicators */}
        {isDesktop && (
          <div className="hidden lg:flex items-center gap-6 text-[10px] font-mono tracking-widest text-slate-500">
            <span className="text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              {t.secureLink}
            </span>
            <span className="text-slate-400">{t.node}</span>
            <span className="text-slate-400">{t.latency}</span>
          </div>
        )}

        {/* Header Controls */}
        <div className="flex items-center space-x-1.5 sm:space-x-2.5">
          {/* Language Selector Dropdown */}
          <div className="relative" ref={langMenuRef}>
            <button
              id="language-select-btn"
              type="button"
              onClick={() => setIsLangMenuOpen((prev) => !prev)}
              className="flex items-center space-x-1 sm:space-x-1.5 px-2 sm:px-2.5 py-1.5 text-[11px] font-mono tracking-wider rounded-lg bg-[#0d0f14] hover:bg-[#161a22] text-slate-200 border border-white/10 hover:border-emerald-500/40 transition active:scale-95 shadow-sm"
              title={t.languageSelect}
              aria-label={t.languageSelect}
              aria-expanded={isLangMenuOpen}
            >
              <Globe className="w-3.5 h-3.5 text-emerald-400 shrink-0 hidden sm:inline" />
              <span className="text-sm sm:text-base leading-none shrink-0">{currentLanguageOption.flag}</span>
              <span className="font-semibold text-xs sm:text-[11px]">{currentLanguageOption.nativeLabel}</span>
              <ChevronDown className={`w-3 h-3 text-slate-400 transition-transform ${isLangMenuOpen ? "rotate-180" : ""}`} />
            </button>

            {/* Dropdown Menu */}
            {isLangMenuOpen && (
              <div className="absolute right-0 mt-2 w-56 rounded-xl bg-[#0c0e14] border border-white/15 shadow-2xl shadow-black/80 py-1.5 z-50 animate-in fade-in zoom-in-95 duration-100 font-mono">
                <div className="px-3 py-1.5 text-[10px] text-slate-500 font-semibold uppercase tracking-wider border-b border-white/5 flex items-center justify-between">
                  <span>{t.languageSelect}</span>
                  <span className="text-[9px] text-emerald-400">{supportedLanguages.length} REGIONS</span>
                </div>
                <div className="py-1 max-h-72 overflow-y-auto">
                  {supportedLanguages.map((option) => {
                    const isSelected = language === option.code;
                    return (
                      <button
                        key={option.code}
                        type="button"
                        onClick={() => {
                          setLanguage(option.code);
                          setIsLangMenuOpen(false);
                        }}
                        className={`w-full px-3 py-2 text-left text-xs flex items-center justify-between transition ${
                          isSelected
                            ? "bg-emerald-500/15 text-emerald-400 font-bold"
                            : "text-slate-300 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        <div className="flex items-center space-x-2.5">
                          <span className="text-base leading-none">{option.flag}</span>
                          <div className="flex flex-col">
                            <span className="text-xs font-semibold">{option.nativeLabel}</span>
                            <span className="text-[10px] text-slate-500 font-normal">{option.label}</span>
                          </div>
                        </div>
                        {isSelected && <Check className="w-3.5 h-3.5 text-emerald-400" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Microbe & Contaminant Encyclopedia Trigger */}
          {onOpenMicrobeGuide && (
            <button
              id="microbe-guide-header-btn"
              onClick={onOpenMicrobeGuide}
              className="flex items-center space-x-1.5 px-2.5 sm:px-3 py-1.5 text-[11px] font-mono tracking-wider rounded-lg bg-[#0d0f14] hover:bg-[#161a22] text-cyan-300 border border-cyan-500/20 hover:border-cyan-500/50 transition active:scale-95 shadow-sm"
              title={t.microbeHeaderBtn}
            >
              <Bug className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span className="hidden sm:inline">{t.microbeHeaderBtn}</span>
            </button>
          )}

          {/* Criteria Guide Modal Trigger */}
          <button
            id="criteria-guide-header-btn"
            onClick={onOpenCriteria}
            className="flex items-center space-x-1.5 px-2.5 sm:px-3 py-1.5 text-[11px] font-mono tracking-wider rounded-lg bg-[#0d0f14] hover:bg-[#161a22] text-slate-300 border border-white/10 hover:border-emerald-500/40 transition active:scale-95"
            title={t.criteriaGuideBtn}
          >
            <HelpCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="hidden sm:inline">{t.criteriaGuideBtn}</span>
          </button>
          
          {/* AI Engine Status Badge (Compact / Hidden on small mobile to save space) */}
          <div className="hidden md:flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-950/30 border border-emerald-500/30 text-[10px] font-mono text-emerald-300">
            <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span className="text-slate-400">{t.engineBadge}</span>
            <span className="font-bold tracking-wider text-emerald-300">GEMINI-3.7-V</span>
          </div>
        </div>
      </div>
    </header>
  );
};

