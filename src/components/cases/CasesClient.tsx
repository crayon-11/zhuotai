"use client";

import { MoldGallery } from "@/components/cases/MoldGallery";
import { PhotoViewer } from "@/components/cases/PhotoViewer";
import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { dictionary } from "@/i18n/dictionary";
import { caseStudies, type CaseStudy } from "@/data/cases";

export function CasesClient() {
  const { t, locale } = useLanguage();
  const [industry, setIndustry] = useState<"all" | CaseStudy["industry"]>("all");

  const tabs: { id: "all" | CaseStudy["industry"]; label: { zh: string; en: string } }[] = [
    { id: "all", label: dictionary.cases.allIndustries },
    { id: "sewing", label: { zh: "工业缝纫设备", en: "Sewing Equipment" } },
    { id: "casting", label: { zh: "脱蜡精密铸造", en: "Lost-Wax Casting" } },
    { id: "industrial", label: { zh: "精密注塑与自动化", en: "Precision Molding" } },
  ];

  const filtered =
    industry === "all" ? caseStudies : caseStudies.filter((c) => c.industry === industry);

  return (
    <div className="bg-slate-50 pb-20">
      <section className="border-b border-slate-200 bg-[#0B1220] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold tracking-wider text-cyan-400 uppercase">
            {locale === "zh" ? "真实量产案例库" : "CUSTOMER SUCCESS"}
          </div>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{t(dictionary.cases.pageTitle)}</h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            {t(dictionary.cases.pageSubtitle)}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setIndustry(tab.id)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                industry === tab.id
                  ? "bg-blue-600 text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
              }`}
            >
              {t(tab.label)}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filtered.map((item) => (
            <article
              key={item.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-blue-300 hover:shadow-lg"
            >
              <div className="bg-slate-100"><PhotoViewer src={item.image} alt={t(item.title)} /></div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-blue-600">{t(item.industryLabel)}</span>
                    <span className="text-slate-400">{t(item.client)}</span>
                  </div>
                  <h2 className="mt-2 text-lg font-bold text-slate-950 group-hover:text-blue-700">
                    {t(item.title)}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{t(item.summary)}</p>
                </div>

                <div className="mt-6">
                  <div className="grid grid-cols-3 gap-3 rounded-xl bg-slate-50 p-3">
                    {item.results.map((r) => (
                      <div key={r.metric}>
                        <div className="font-mono text-base font-bold text-blue-600 sm:text-lg">
                          {r.metric}
                        </div>
                        <div className="text-[11px] text-slate-500">{t(r.label)}</div>
                      </div>
                    ))}
                  </div>
                  <Link href={`/cases/${item.slug}`} className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-600">
                    <span>{t(dictionary.cases.readCase)}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <MoldGallery />
    </div>
  );
}
