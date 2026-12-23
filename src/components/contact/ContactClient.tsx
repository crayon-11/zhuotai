"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, CheckCircle2, Clock, Copy, Mail, MapPin, Phone, Send } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { dictionary } from "@/i18n/dictionary";
import { siteData } from "@/data/site";

export function ContactClient() {
  const { t, locale } = useLanguage();
  const searchParams = useSearchParams();

  const [selectedOfficeId, setSelectedOfficeId] = useState(siteData.offices[0].id);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [inquiryType, setInquiryType] = useState("mold-quote");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [productInterest, setProductInterest] = useState(() => searchParams.get("product") ?? "");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [ticketId, setTicketId] = useState<string | null>(null);

  const activeOffice =
    siteData.offices.find((o) => o.id === selectedOfficeId) ?? siteData.offices[0];

  const handleCopy = (val: string, key: string) => {
    navigator.clipboard?.writeText(val).catch(() => {});
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiryType,
          name,
          company,
          phone,
          email,
          productInterest,
          message,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; ticketId?: string; error?: string };
      if (!res.ok || !data.ok) {
        setErrorMsg(
          data.error ??
            (locale === "zh" ? "请检查填写信息是否完整有效" : "Please verify all required fields.")
        );
      } else {
        setTicketId(data.ticketId ?? "ZT-2026-880124");
      }
    } catch {
      setErrorMsg(locale === "zh" ? "提交失败，请稍后重试" : "Submission failed, please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const inquiryOptions = [
    { id: "mold-quote", label: { zh: "脱蜡模 / 精密模具开模报价", en: "Wax Die / Mold Tooling Quote" } },
    { id: "sewing-oem", label: { zh: "缝纫机配件批量采购 / OEM", en: "Sewing Parts OEM / Bulk Supply" } },
    { id: "casting-sample", label: { zh: "熔模精铸件打样与试产", en: "Investment Casting Prototyping" } },
    { id: "factory-visit", label: { zh: "预约验厂与技术交流", en: "Plant Tour & Technical Review" } },
  ];

  return (
    <div className="bg-slate-50 pb-20">
      <section className="border-b border-slate-200 bg-[#0B1220] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold tracking-wider text-cyan-400 uppercase">
            {locale === "zh" ? "工程技术对接中心" : "ENGINEERING DESK"}
          </div>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{t(dictionary.contact.pageTitle)}</h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            {t(dictionary.contact.pageSubtitle)}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-xl font-bold text-slate-950">{t(dictionary.contact.formTitle)}</h2>

              {ticketId ? (
                <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
                  <div className="flex items-center gap-2.5 text-emerald-800">
                    <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                    <span className="text-lg font-bold">{t(dictionary.contact.successTitle)}</span>
                  </div>
                  <p className="mt-2 text-sm text-emerald-900">{t(dictionary.contact.successDesc)}</p>
                  <div className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 font-mono text-sm font-bold text-slate-900 ring-1 ring-emerald-200">
                    <span>{locale === "zh" ? "跟踪单号：" : "Ticket ID:"}</span>
                    <span className="text-blue-600">{ticketId}</span>
                  </div>
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => {
                        setTicketId(null);
                        setMessage("");
                      }}
                      className="rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-600"
                    >
                      {t(dictionary.contact.submitAnother)}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      {t(dictionary.contact.inquiryType)}
                    </label>
                    <div className="mt-2 grid gap-2 sm:grid-cols-2">
                      {inquiryOptions.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setInquiryType(opt.id)}
                          className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                            inquiryType === opt.id
                              ? "border-blue-600 bg-blue-50 text-blue-700"
                              : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-white"
                          }`}
                        >
                          {t(opt.label)}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        {t(dictionary.contact.nameLabel)} *
                      </label>
                      <input
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={locale === "zh" ? "例如：张伟" : "e.g. David Zhang"}
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        {t(dictionary.contact.companyLabel)} *
                      </label>
                      <input
                        required
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder={locale === "zh" ? "例如：杰星缝制机械有限公司" : "Company Ltd."}
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        {t(dictionary.contact.phoneLabel)} *
                      </label>
                      <input
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+86 138-0000-0000"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        {t(dictionary.contact.emailLabel)} *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="engineer@company.com"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      {t(dictionary.contact.productInterest)}
                    </label>
                    <input
                      value={productInterest}
                      onChange={(e) => setProductInterest(e.target.value)}
                      placeholder={
                        locale === "zh"
                          ? "例如：ZT-LW-420 脱蜡模 / 平缝机旋梭 / 注塑齿轮模"
                          : "e.g. ZT-LW-420 Wax Die / Rotary Hook / Gear Mold"
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      {t(dictionary.contact.messageLabel)} *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        locale === "zh"
                          ? "请描述目标零件材质（如 304/42CrMo/SCM415）、预估年需求量、关键公差或图纸格式..."
                          : "Describe target alloy, estimated annual volume, critical tolerances, or CAD format..."
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    <span>
                      {submitting
                        ? t(dictionary.contact.submitting)
                        : t(dictionary.contact.submitBtn)}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Offices Column */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-xl font-bold text-slate-950">{t(dictionary.contact.officesTitle)}</h2>

              <div className="mt-5 flex flex-wrap gap-2">
                {siteData.offices.map((office) => (
                  <button
                    key={office.id}
                    type="button"
                    onClick={() => setSelectedOfficeId(office.id)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                      selectedOfficeId === office.id
                        ? "bg-slate-900 text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {t(office.city).split("·")[0].trim()}
                  </button>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-slate-100 bg-slate-50 p-5">
                <div className="text-xs font-semibold text-blue-600">{t(activeOffice.role)}</div>
                <div className="mt-1 text-base font-bold text-slate-950">{t(activeOffice.city)}</div>

                <div className="mt-4 space-y-3 text-sm text-slate-700">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                    <span>{t(activeOffice.address)}</span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 shrink-0 text-blue-600" />
                      <span className="font-mono font-medium">{activeOffice.phone}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(activeOffice.phone, "phone")}
                      className="inline-flex items-center gap-1 rounded-lg bg-white px-2 py-1 text-xs text-slate-500 ring-1 ring-slate-200 hover:text-blue-600"
                    >
                      {copiedKey === "phone" ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-600" />
                          <span>{t(dictionary.contact.copySuccess)}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>{locale === "zh" ? "复制" : "Copy"}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <Mail className="h-4 w-4 shrink-0 text-blue-600" />
                      <span className="font-mono text-xs sm:text-sm">{activeOffice.email}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(activeOffice.email, "email")}
                      className="inline-flex items-center gap-1 rounded-lg bg-white px-2 py-1 text-xs text-slate-500 ring-1 ring-slate-200 hover:text-blue-600"
                    >
                      {copiedKey === "email" ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-600" />
                          <span>{t(dictionary.contact.copySuccess)}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>{locale === "zh" ? "复制" : "Copy"}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center gap-2.5 text-xs text-slate-500">
                    <Clock className="h-4 w-4 shrink-0 text-slate-400" />
                    <span>{t(activeOffice.hours)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-950 p-6 text-white">
              <div className="text-xs font-semibold text-cyan-400 uppercase">
                {locale === "zh" ? "图纸保密承诺" : "NDA & IP PROTECTION"}
              </div>
              <h3 className="mt-1.5 text-base font-bold">
                {locale === "zh"
                  ? "支持标准 NDA 保密协议与加密图纸传输"
                  : "Standard Mutual NDA & Encrypted CAD Handling"}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {locale === "zh"
                  ? "所有客户发送的 STEP / IGES / XT / DWG 模具与配件图纸均在独立内网 PDM 系统中加密流转，严禁任何形式的第三方外泄。"
                  : "All customer STEP/IGES/XT/DWG drawings are processed inside an isolated internal PDM vault with strict IP protection."}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
