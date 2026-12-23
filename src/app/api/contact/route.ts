import { NextResponse } from "next/server";

interface ContactPayload {
  inquiryType?: string;
  name?: string;
  company?: string;
  phone?: string;
  email?: string;
  productInterest?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    const inquiryType = (body.inquiryType ?? "mold-quote").trim();
    const name = (body.name ?? "").trim();
    const company = (body.company ?? "").trim();
    const email = (body.email ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const productInterest = (body.productInterest ?? "").trim();
    const message = (body.message ?? "").trim();

    if (name.length < 2) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }
    if (company.length < 2) {
      return NextResponse.json({ error: "Company name is required" }, { status: 400 });
    }
    if (!email.includes("@") || !email.includes(".")) {
      return NextResponse.json({ error: "Valid business email is required" }, { status: 400 });
    }
    if (phone.length < 6) {
      return NextResponse.json({ error: "Valid phone number is required" }, { status: 400 });
    }
    if (message.length < 5) {
      return NextResponse.json({ error: "Please provide project details" }, { status: 400 });
    }

    const ticketId = `ZT-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;

    // Optional WeCom (企业微信) group robot webhook notification for domestic China sales team
    const wecomWebhook = process.env.WECOM_WEBHOOK_URL?.trim();
    if (wecomWebhook) {
      await fetch(wecomWebhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          msgtype: "markdown",
          markdown: {
            content: [
              `### 官网新工程询价通知（${ticketId}）`,
              `> **咨询类型**：${inquiryType}`,
              `> **联系人**：${name}（${company}）`,
              `> **电话**：${phone}`,
              `> **邮箱**：${email}`,
              productInterest ? `> **意向型号**：${productInterest}` : null,
              `> **需求描述**：${message}`,
            ]
              .filter(Boolean)
              .join("\n"),
          },
        }),
        signal: AbortSignal.timeout(5000),
      }).catch(() => {
        // Non-blocking: do not fail customer submission if webhook times out
      });
    }

    return NextResponse.json({
      ok: true,
      ticketId,
      receivedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}
