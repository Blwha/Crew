import React from "react";
import { X, CheckCircle2, Search, ShieldAlert, Terminal } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

interface CriteriaModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CriteriaModal: React.FC<CriteriaModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050608]/80 backdrop-blur-md animate-fadeIn font-sans">
      <div className="bg-[#0d0f14] border border-white/15 rounded-xl max-w-2xl w-full p-6 shadow-2xl relative overflow-hidden text-slate-300">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/5">
          <div className="flex items-center space-x-2.5">
            <div className="p-1.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Terminal className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-xs font-mono font-bold tracking-widest text-white uppercase">
                {t.criteriaModalTitle}
              </h2>
              <p className="text-[11px] font-mono text-slate-500">
                {t.criteriaModalSub}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-white/5 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4 my-5 text-xs text-slate-300 max-h-[65vh] overflow-y-auto pr-1">
          {/* Section 1 */}
          <div className="p-4 rounded-lg bg-[#050608] border border-white/5 space-y-2">
            <div className="flex items-center space-x-2 text-emerald-400 font-mono font-semibold text-xs uppercase">
              <Search className="w-3.5 h-3.5" />
              <span>{t.criteria01Title}</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              {t.criteria01Desc}
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1 font-mono text-[11px]">
              <li className="p-2.5 rounded bg-[#0d0f14] border border-white/5">
                <span className="font-semibold text-white block uppercase text-[10px] text-emerald-400">
                  01. {t.criteria01Item1Title}
                </span>
                <span className="text-slate-400 text-[10px] leading-tight block mt-1">
                  {t.criteria01Item1Desc}
                </span>
              </li>
              <li className="p-2.5 rounded bg-[#0d0f14] border border-white/5">
                <span className="font-semibold text-white block uppercase text-[10px] text-emerald-400">
                  02. {t.criteria01Item2Title}
                </span>
                <span className="text-slate-400 text-[10px] leading-tight block mt-1">
                  {t.criteria01Item2Desc}
                </span>
              </li>
              <li className="p-2.5 rounded bg-[#0d0f14] border border-white/5">
                <span className="font-semibold text-white block uppercase text-[10px] text-emerald-400">
                  03. {t.criteria01Item3Title}
                </span>
                <span className="text-slate-400 text-[10px] leading-tight block mt-1">
                  {t.criteria01Item3Desc}
                </span>
              </li>
            </ul>
          </div>

          {/* Section 2 */}
          <div className="p-4 rounded-lg bg-[#050608] border border-white/5 space-y-2">
            <div className="flex items-center space-x-2 text-emerald-400 font-mono font-semibold text-xs uppercase">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{t.criteria02Title}</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              {t.criteria02Desc}
            </p>
          </div>

          {/* Section 3 */}
          <div className="p-4 rounded-lg bg-amber-500/5 border border-amber-500/20 space-y-2">
            <div className="flex items-center space-x-2 text-amber-400 font-mono font-semibold text-xs uppercase">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>{t.criteria03Title}</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              {t.criteria03Desc}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px] font-mono pt-1">
              <div className="p-2 rounded bg-[#0d0f14] border border-white/5 text-slate-300">
                <span className="text-amber-400 font-semibold block">{t.criteria03Item1Title}</span>
                {t.criteria03Item1Desc}
              </div>
              <div className="p-2 rounded bg-[#0d0f14] border border-white/5 text-slate-300">
                <span className="text-amber-400 font-semibold block">{t.criteria03Item2Title}</span>
                {t.criteria03Item2Desc}
              </div>
              <div className="p-2 rounded bg-[#0d0f14] border border-white/5 text-slate-300">
                <span className="text-amber-400 font-semibold block">{t.criteria03Item3Title}</span>
                {t.criteria03Item3Desc}
              </div>
              <div className="p-2 rounded bg-[#0d0f14] border border-white/5 text-slate-300">
                <span className="text-amber-400 font-semibold block">{t.criteria03Item4Title}</span>
                {t.criteria03Item4Desc}
              </div>
            </div>
            <p className="text-[10px] font-mono text-amber-300/80 pt-1">
              {t.criteria03Note}
            </p>
          </div>
        </div>

        <div className="flex justify-end pt-3 border-t border-white/5">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono font-bold text-xs uppercase tracking-wider rounded shadow transition active:scale-95"
          >
            {t.modalCloseBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
