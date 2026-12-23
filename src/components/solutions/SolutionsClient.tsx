"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, AlertTriangle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { dictionary } from "@/i18n/dictionary";
import { solutions } from "@/data/solutions";
import { ProcessArchitectureSvg } from "@/components/shared/ProcessArchitectureSvg";

export function SolutionsClient() {
  const { t, locale } = useLanguage();

  return (
    <div className="bg-slate-50 pb-20">
      <section className="border-b border-slate-200 bg-[#0B1220] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold tracking-wider text-cyan-400 uppercase">
            {locale === "zh" ? "工程与制造工艺体系" : "ENGINEERING SOLUTIONS"}
          </div>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{t(dictionary.solutions.pageTitle)}</h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            {t(dictionary.solutions.pageSubtitle)}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="mb-10">
          <ProcessArchitectureSvg />
        </div>

        <div className="space-y-8">
          {solutions.map((sol) => (
            <div
              key={sol.slug}
              className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <img
                  src={sol.image}
                  alt={t(sol.title)}
                  className="h-full min-h-[260px] w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                <div>
                  <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                    {t(sol.tag)}
                  </span>
                  <h2 className="mt-3 text-xl font-bold text-slate-950 sm:text-2xl">
                    {t(sol.title)}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">{t(sol.subtitle)}</p>

                  <div className="mt-5 space-y-2">
                    <div className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                      {t(dictionary.solutions.painPoints)}
                    </div>
                    {sol.painPoints.slice(0, 2).map((p, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 sm:text-sm">
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                        <span>{t(p)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 grid grid-cols-3 gap-3 rounded-2xl bg-slate-50 p-4">
                    {sol.outcomes.map((o) => (
                      <div key={o.metric}>
                        <div className="font-mono text-lg font-bold text-blue-600 sm:text-xl">
                          {o.metric}
                        </div>
                        <div className="text-[11px] text-slate-500">{t(o.label)}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-5">
                  <Link
                    href={`/solutions/${sol.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-600 sm:text-sm"
                  >
                    <span>{locale === "zh" ? "查看完整工艺流程" : "Explore Workflow"}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href={`/contact?product=${encodeURIComponent(sol.slug)}`}
                    className="text-xs font-semibold text-blue-600 hover:text-blue-700 sm:text-sm"
                  >
                    {t(dictionary.solutions.consultSolution)}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
