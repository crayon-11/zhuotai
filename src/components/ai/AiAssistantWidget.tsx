"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  Bot,
  Send,
  Sparkles,
  Trash2,
  X,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { products } from "@/data/products";

interface UiMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  mode?: "kimi" | "local-demo";
  suggestedSkus?: string[];
}

export function AiAssistantWidget({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { locale } = useLanguage();
  const isZh = locale === "zh";

  const [messages, setMessages] = useState<UiMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeMode, setActiveMode] = useState<"kimi" | "local-demo" | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  if (!open) return null;

  const starterPrompts = isZh
    ? [
        "包缝机弯针座脱蜡模缩水率怎么控制？",
        "5500转平缝机旋梭什么材质和硬度？",
        "开一套多腔注塑模需要什么图纸和周期？",
      ]
    : [
        "How do you control shrinkage in lost-wax dies?",
        "Specs for 5,500 RPM sewing rotary hooks?",
        "What CAD files & lead time for multi-cavity molds?",
      ];

  const sendMessage = async (textOverride?: string) => {
    const text = (textOverride ?? input).trim();
    if (!text || loading) return;

    const userMsg: UiMessage = {
      id: `u-${messages.length}`,
      role: "user",
      content: text,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    if (!textOverride) setInput("");
    setErrorMsg(null);
    setLoading(true);

    setTimeout(() => {
      scrollRef.current?.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }, 30);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale,
          messages: nextHistory.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        mode?: "kimi" | "local-demo";
        warning?: string;
        reply?: string;
        suggestedSkus?: string[];
        error?: string;
      };

      if (!res.ok || !data.ok || !data.reply) {
        setErrorMsg(
          data.error ??
            (isZh ? "请求异常，请稍后再试。" : "Request failed, please try again.")
        );
      } else {
        setActiveMode(data.mode ?? "kimi");
        if (data.warning) {
          setErrorMsg(data.warning);
        }
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${nextHistory.length}`,
            role: "assistant",
            content: data.reply ?? "",
            mode: data.mode,
            suggestedSkus: data.suggestedSkus ?? [],
          },
        ]);
      }
    } catch {
      setErrorMsg(isZh ? "网络连接异常，请稍后重试。" : "Network error, please retry.");
    } finally {
      setLoading(false);
      setTimeout(() => {
        scrollRef.current?.scrollTo({
          top: scrollRef.current.scrollHeight,
          behavior: "smooth",
        });
      }, 60);
    }
  };

  return (
    <div className="fixed right-4 bottom-20 z-50 flex h-[540px] max-h-[80vh] w-[calc(100vw-2rem)] max-w-md flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:right-5">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 bg-[#0B1220] px-4 py-3 text-white">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-600 text-white">
            <Bot className="h-4 w-4" />
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-sm font-bold">
              <span>{isZh ? "桌泰 AI 工艺顾问" : "Zhuotai AI Advisor"}</span>
              <span className="rounded bg-blue-500/20 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-cyan-300">
                Kimi
              </span>
            </div>
            <div className="text-[11px] text-slate-400">
              {activeMode === "local-demo"
                ? isZh
                  ? "本地知识库预览（配好 Key 后自动切 Kimi）"
                  : "Local KB preview (configure MOONSHOT_API_KEY)"
                : isZh
                  ? "模具 · 缝纫机配件 · 脱蜡模选型问答"
                  : "Molds · Sewing Parts · Lost-Wax Q&A"}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {messages.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setMessages([]);
                setErrorMsg(null);
              }}
              aria-label="Clear chat"
              title={isZh ? "清空对话" : "Clear chat"}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close AI Advisor"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div ref={scrollRef} className="flex-1 space-y-3.5 overflow-y-auto bg-slate-50 p-4">
        {messages.length === 0 ? (
          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 text-xs leading-relaxed text-slate-700 shadow-sm">
              <div className="flex items-center gap-1.5 font-bold text-slate-900">
                <Sparkles className="h-3.5 w-3.5 text-blue-600" />
                <span>
                  {isZh
                    ? "您好！我可以帮您解答选型与工艺问题"
                    : "Hi! Ask me about tooling & sewing parts specs"}
                </span>
              </div>
              <p className="mt-1.5 text-slate-500">
                {isZh
                  ? "支持查询脱蜡模缩水补偿、旋梭/针板耐磨材质、多腔注塑模加工公差及交期预估。"
                  : "Ask about wax-die shrinkage, rotary hook wear coatings, mold tolerances, and lead times."}
              </p>
            </div>

            <div className="space-y-2">
              <div className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                {isZh ? "常见工程咨询" : "Quick Prompts"}
              </div>
              {starterPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="block w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-left text-xs font-medium text-slate-700 transition hover:border-blue-300 hover:bg-blue-50/50 hover:text-blue-700"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
            >
              <div
                className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap sm:text-[13px] ${
                  msg.role === "user"
                    ? "bg-blue-600 text-white"
                    : "border border-slate-200 bg-white text-slate-800 shadow-sm"
                }`}
              >
                {msg.content}
              </div>

              {msg.role === "assistant" &&
                msg.suggestedSkus &&
                msg.suggestedSkus.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {msg.suggestedSkus.map((sku) => {
                      const prod = products.find((p) => p.sku === sku);
                      if (!prod) return null;
                      return (
                        <Link
                          key={sku}
                          href={`/products/${prod.slug}`}
                          onClick={onClose}
                          className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700 hover:bg-blue-100"
                        >
                          <span className="font-mono">{sku}</span>
                          <span>· {isZh ? "查看参数" : "Specs"}</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      );
                    })}
                    <Link
                      href={`/contact?product=${encodeURIComponent(msg.suggestedSkus[0])}`}
                      onClick={onClose}
                      className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-blue-600"
                    >
                      <span>{isZh ? "带型号询价" : "Quote SKU"}</span>
                    </Link>
                  </div>
                )}
            </div>
          ))
        )}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Loader2 className="h-3.5 w-3.5 animate-spin text-blue-600" />
            <span>{isZh ? "AI 工程师正在分析工艺参数..." : "Analyzing tooling parameters..."}</span>
          </div>
        )}

        {errorMsg && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
            {errorMsg}
          </div>
        )}
      </div>

      {/* Input Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage();
        }}
        className="flex items-center gap-2 border-t border-slate-200 bg-white p-3"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={
            isZh ? "输入材质、公差或配件问题..." : "Ask about alloy, tolerance, or parts..."
          }
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none sm:text-sm"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          aria-label="Send"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white transition hover:bg-blue-700 disabled:opacity-50"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
