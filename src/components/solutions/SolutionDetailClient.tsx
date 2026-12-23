"use client";

import React from "react";
import Link from "next/link";
import { AlertTriangle, ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { dictionary } from "@/i18n/dictionary";
import type { SolutionItem } from "@/data/solutions";
import { products } from "@/data/products";

export function SolutionDetailClient({ solution }: { solution: SolutionItem }) {
  const { t, locale } = useLanguage();
  const related = products.filter((p) => solution.recommendedProductSlugs.includes(p.slug));

  return (
    <div className="bg-slate-50 pb-20">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <Link
            href="/solutions"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-600"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{t(dictionary.nav.viewAllSolutions)}</span>
          </Link>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="grid lg:grid-cols-12">
            <div className="p-6 sm:p-10 lg:col-span-7">
              <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                {t(solution.tag)}
              </span>
              <h1 className="mt-3 text-2xl font-bold text-slate-950 sm:text-3xl">
                {t(solution.title)}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {t(solution.subtitle)}
              </p>

              <div className="mt-8 grid grid-cols-3 gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-4">
                {solution.outcomes.map((o) => (
                  <div key={o.metric}>
                    <div className="font-mono text-2xl font-bold text-blue-600">{o.metric}</div>
                    <div className="mt-0.5 text-xs text-slate-600">{t(o.label)}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              <img
                src={solution.image}
                alt={t(solution.title)}
                className="h-full min-h-[240px] w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Pain Points & Workflow */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5">
            <h2 className="text-lg font-bold text-slate-950">{t(dictionary.solutions.painPoints)}</h2>
            <div className="mt-4 space-y-4">
              {solution.painPoints.map((p, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 rounded-xl border border-amber-100 bg-amber-50/50 p-4 text-sm text-slate-700"
                >
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                  <span>{t(p)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7">
            <h2 className="text-lg font-bold text-slate-950">
              {t(dictionary.solutions.architecture)}
            </h2>
            <div className="mt-4 space-y-4">
              {solution.workflowSteps.map((ws) => (
                <div
                  key={ws.step}
                  className="flex items-start gap-4 rounded-xl border border-slate-100 bg-slate-50/60 p-4"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600 font-mono text-xs font-bold text-white">
                    {ws.step}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">{t(ws.title)}</div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {t(ws.desc)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recommended Products */}
        {related.length > 0 && (
          <div className="mt-10">
            <h2 className="text-xl font-bold text-slate-950">
              {t(dictionary.solutions.recommendedProducts)}
            </h2>
            <div className="mt-4 grid gap-6 md:grid-cols-2">
              {related.map((prod) => (
                <Link
                  key={prod.slug}
                  href={`/products/${prod.slug}`}
                  className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-blue-300"
                >
                  <img
                    src={prod.image}
                    alt={t(prod.name)}
                    className="h-20 w-24 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="font-mono text-xs font-semibold text-blue-600">{prod.sku}</div>
                    <div className="truncate text-sm font-bold text-slate-950">{t(prod.name)}</div>
                    <div className="mt-1 text-xs text-slate-500">
                      {prod.keySpecs.tolerance} · {t(prod.keySpecs.leadTime)}
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-slate-900 p-6 text-white">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-6 w-6 text-cyan-400" />
            <div>
              <div className="text-base font-bold">
                {locale === "zh" ? "需要针对您零件图纸的工艺可行性评估？" : "Need a DFM assessment for your CAD part?"}
              </div>
              <div className="text-xs text-slate-400">
                {locale === "zh" ? "提交需求后 24 小时内由专职模具工程师回复" : "Tooling engineer response within 24 hours"}
              </div>
            </div>
          </div>
          <Link
            href={`/contact?product=${encodeURIComponent(solution.slug)}`}
            className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500"
          >
            {t(dictionary.solutions.consultSolution)}
          </Link>
        </div>
      </section>
    </div>
  );
}
