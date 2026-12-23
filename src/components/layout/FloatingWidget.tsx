"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, Bot, MessageSquareText } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { AiAssistantWidget } from "@/components/ai/AiAssistantWidget";

export function FloatingWidget() {
  const { locale } = useLanguage();
  const [showTop, setShowTop] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <AiAssistantWidget open={aiOpen} onClose={() => setAiOpen(false)} />

      <div className="fixed right-4 bottom-5 z-40 flex flex-col items-end gap-2.5 sm:right-5">
        <button
          type="button"
          onClick={() => setAiOpen((prev) => !prev)}
          className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white shadow-lg ring-1 ring-blue-500/40 transition hover:bg-blue-700"
        >
          <Bot className="h-4 w-4 text-cyan-400" />
          <span>{locale === "zh" ? "AI 工艺顾问 · Kimi" : "AI Advisor · Kimi"}</span>
        </button>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-700"
          >
            <MessageSquareText className="h-4 w-4" />
            <span>{locale === "zh" ? "快速图纸询价" : "Quick Quote"}</span>
          </Link>

          {showTop && (
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Scroll to top"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-md transition hover:border-blue-300 hover:text-blue-600"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </>
  );
}
