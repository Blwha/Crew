import React, { useState, useEffect } from "react";
import { Send, User, Bot, Loader2, Terminal } from "lucide-react";
import { MoldAnalysisResult, ChatMessage } from "../types";
import { useLanguage } from "../context/LanguageContext";

interface ExpertChatProps {
  previousAnalysis: MoldAnalysisResult;
  selectedImage: string | null;
}

export const ExpertChat: React.FC<ExpertChatProps> = ({
  previousAnalysis,
  selectedImage,
}) => {
  const { language, t } = useLanguage();

  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: "initial-welcome",
      sender: "assistant",
      text: `${t.chatWelcome} (${t.riskGaugeLabel}: ${previousAnalysis.humanRiskScore ?? previousAnalysis.confidenceScore ?? 0}/100, ${t.taxonEstimateLabel}: ${previousAnalysis.moldTypeEstimate}).`,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const suggestedQuestions = [
    t.suggestedQ1,
    t.suggestedQ2,
    t.suggestedQ3,
    t.suggestedQ4,
  ];

  // Update initial message if language changes and only initial message is present
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === "initial-welcome") {
        return [
          {
            id: "initial-welcome",
            sender: "assistant",
            text: `${t.chatWelcome} (${t.riskGaugeLabel}: ${previousAnalysis.humanRiskScore ?? previousAnalysis.confidenceScore ?? 0}/100, ${t.taxonEstimateLabel}: ${previousAnalysis.moldTypeEstimate}).`,
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          },
        ];
      }
      return prev;
    });
  }, [language, previousAnalysis, t]);

  const handleSend = async (questionText?: string) => {
    const textToSend = (questionText || input).trim();
    if (!textToSend || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/ask-expert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: selectedImage,
          previousAnalysis,
          question: textToSend,
          language,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to retrieve AI consultation.");
      }

      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: "assistant",
        text: data.answer || "No response generated.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err: any) {
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: "assistant",
        text: `Error: ${err.message || "Failed to connect to consultation server."}`,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-5 rounded-xl bg-[#0d0f14] border border-white/10 shadow-xl space-y-4 font-sans">
      <div className="flex items-center justify-between pb-3 border-b border-white/5">
        <div className="flex items-center space-x-2">
          <div className="p-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <Terminal className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-xs font-mono font-bold tracking-widest text-white uppercase">
              {t.chatTitle}
            </h3>
            <p className="text-[10px] font-mono text-slate-500">{t.chatSub}</p>
          </div>
        </div>
      </div>

      {/* Suggested Quick Questions */}
      <div className="space-y-1.5">
        <span className="text-[10px] font-mono uppercase text-slate-400">{t.frequentInquiriesTitle}</span>
        <div className="flex flex-wrap gap-1.5">
          {suggestedQuestions.map((q, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSend(q)}
              disabled={isLoading}
              className="text-[11px] px-2.5 py-1 rounded bg-[#050608] hover:bg-slate-800 text-slate-300 border border-white/10 transition active:scale-95 text-left disabled:opacity-50 font-mono"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Message Thread */}
      <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start space-x-2.5 ${
              msg.sender === "user" ? "flex-row-reverse space-x-reverse" : ""
            }`}
          >
            <div
              className={`w-6 h-6 rounded flex items-center justify-center shrink-0 font-mono text-xs ${
                msg.sender === "user"
                  ? "bg-emerald-500 text-slate-950 font-bold"
                  : "bg-[#050608] border border-white/10 text-emerald-400"
              }`}
            >
              {msg.sender === "user" ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
            </div>

            <div
              className={`p-3 rounded-lg max-w-[85%] text-xs leading-relaxed ${
                msg.sender === "user"
                  ? "bg-emerald-600/90 text-white rounded-tr-none shadow"
                  : "bg-[#050608] border border-white/10 text-slate-200 rounded-tl-none font-sans"
              }`}
            >
              <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>
              <span className={`text-[9px] font-mono block mt-1 ${msg.sender === "user" ? "text-emerald-200" : "text-slate-500"}`}>
                {msg.timestamp}
              </span>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-start space-x-2.5">
            <div className="w-6 h-6 rounded bg-[#050608] border border-white/10 text-emerald-400 flex items-center justify-center shrink-0">
              <Bot className="w-3.5 h-3.5" />
            </div>
            <div className="p-3 rounded-lg bg-[#050608] border border-white/10 text-slate-400 text-xs flex items-center space-x-2 font-mono">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-400" />
              <span>{t.generatingConsult}</span>
            </div>
          </div>
        )}
      </div>

      {/* Input Field */}
      <div className="flex items-center space-x-2 pt-2 border-t border-white/5">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder={t.chatPlaceholder}
          disabled={isLoading}
          className="flex-1 px-3 py-2 text-xs rounded-lg bg-[#050608] border border-white/10 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
        />
        <button
          type="button"
          onClick={() => handleSend()}
          disabled={!input.trim() || isLoading}
          className="px-3.5 py-2 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-black rounded-lg text-xs font-mono font-bold tracking-wider flex items-center space-x-1.5 transition active:scale-95"
        >
          <Send className="w-3.5 h-3.5" />
          <span>{t.sendBtn}</span>
        </button>
      </div>
    </div>
  );
};
