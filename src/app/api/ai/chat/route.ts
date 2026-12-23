import { NextResponse } from "next/server";
import {
  buildLocalKnowledgeReply,
  buildSystemPrompt,
  extractSuggestedSkus,
} from "@/lib/knowledgeBase";
import type { Locale } from "@/i18n/dictionary";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface ChatRequestPayload {
  messages?: ChatMessage[];
  locale?: Locale;
}

// Simple in-memory rate limiter per IP (resets every 60s)
const rateMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateMap.set(ip, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  if (entry.count >= 20) return false;
  entry.count += 1;
  return true;
}

export async function POST(request: Request) {
  try {
    const forwarded = request.headers.get("x-forwarded-for");
    const ip = forwarded?.split(",")[0]?.trim() || "local";
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "请求过于频繁，请 1 分钟后再试 / Too many requests, please wait 1 minute." },
        { status: 429 }
      );
    }

    const body = (await request.json()) as ChatRequestPayload;
    const locale: Locale = body.locale === "en" ? "en" : "zh";
    const rawMessages = Array.isArray(body.messages) ? body.messages : [];

    const sanitizedMessages = rawMessages
      .filter(
        (m) =>
          (m.role === "user" || m.role === "assistant") &&
          typeof m.content === "string" &&
          m.content.trim().length > 0
      )
      .slice(-8)
      .map((m) => ({
        role: m.role,
        content: m.content.trim().slice(0, 1500),
      }));

    if (sanitizedMessages.length === 0) {
      return NextResponse.json({ error: "Message cannot be empty" }, { status: 400 });
    }

    const lastUserMessage =
      [...sanitizedMessages].reverse().find((m) => m.role === "user")?.content ?? "";

    const apiKey = process.env.MOONSHOT_API_KEY?.trim();
    const baseUrl = (process.env.MOONSHOT_BASE_URL?.trim() || "https://api.moonshot.cn/v1").replace(
      /\/+$/,
      ""
    );
    const model = process.env.MOONSHOT_MODEL?.trim() || "moonshot-v1-8k";

    // Fallback gracefully to local knowledge base if MOONSHOT_API_KEY is not configured yet
    if (!apiKey) {
      const demo = buildLocalKnowledgeReply(lastUserMessage, locale);
      return NextResponse.json({
        ok: true,
        mode: "local-demo",
        model: "local-kb",
        reply: demo.reply,
        suggestedSkus: demo.suggestedSkus,
      });
    }

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.3,
        max_tokens: 800,
        messages: [
          { role: "system", content: buildSystemPrompt(locale) },
          ...sanitizedMessages,
        ],
      }),
      signal: AbortSignal.timeout(25_000),
    });

    if (!response.ok) {
      const errText = await response.text().catch(() => "");
      const demo = buildLocalKnowledgeReply(lastUserMessage, locale);
      const isBillingOrAuth =
        response.status === 401 ||
        response.status === 402 ||
        response.status === 429 ||
        errText.toLowerCase().includes("suspended") ||
        errText.toLowerCase().includes("quota");

      if (isBillingOrAuth) {
        return NextResponse.json({
          ok: true,
          mode: "local-demo",
          model: "local-kb",
          warning:
            locale === "zh"
              ? `Kimi 账户当前配额不足或状态异常 (${response.status})，已自动降级为站内工艺知识库回答。`
              : `Kimi API quota/account issue (${response.status}); fell back to local engineering KB.`,
          reply: demo.reply,
          suggestedSkus: demo.suggestedSkus,
        });
      }

      return NextResponse.json(
        {
          error: `Kimi 服务暂时不可用 (${response.status})${errText ? `: ${errText.slice(0, 120)}` : ""}`,
        },
        { status: response.status >= 500 ? 502 : response.status }
      );
    }

    const data = (await response.json()) as {
      choices?: { message?: { content?: string } }[];
      model?: string;
    };

    const reply = data.choices?.[0]?.message?.content?.trim();
    if (!reply) {
      return NextResponse.json({ error: "Empty response from Kimi API" }, { status: 502 });
    }

    return NextResponse.json({
      ok: true,
      mode: "kimi",
      model: data.model ?? model,
      reply,
      suggestedSkus: extractSuggestedSkus(reply),
    });
  } catch {
    return NextResponse.json(
      { error: "AI 顾问请求超时或发生异常，请稍后重试。" },
      { status: 500 }
    );
  }
}
