"use client";

import { PhotoViewer } from "@/components/cases/PhotoViewer";
import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { dictionary } from "@/i18n/dictionary";
import type { CaseStudy } from "@/data/cases";
import { products } from "@/data/products";

export function CaseDetailClient({ item }: { item: CaseStudy }) {
  const { t, locale } = useLanguage();
  const related = products.filter((p) => item.relatedProductSlugs.includes(p.slug));

  return (
    <div className="bg-slate-50 pb-20">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <Link
            href="/cases"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-600"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{t(dictionary.cases.backToCases)}</span>
          </Link>
        </div>
      </div>

      <section className="mx-auto max-w-5xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="bg-slate-100">
            <PhotoViewer src={item.image} alt={t(item.title)} />
          </div>
          <div className="p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="rounded-md bg-blue-50 px-2.5 py-1 font-semibold text-blue-700">
                {t(item.industryLabel)}
              </span>
              <span className="text-slate-500">{t(item.client)}</span>
            </div>
            <h1 className="mt-3 text-2xl font-bold text-slate-950 sm:text-3xl">{t(item.title)}</h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {t(item.summary)}
            </p>

            <div className="mt-8 grid gap-4 rounded-2xl border border-slate-100 bg-slate-950 p-6 text-white sm:grid-cols-3">
              {item.results.map((r) => (
                <div key={r.metric}>
                  <div className="font-mono text-2xl font-bold text-cyan-400">{r.metric}</div>
                  <div className="mt-1 text-xs text-slate-300">{t(r.label)}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <div>
                <h2 className="text-lg font-bold text-slate-950">{t(dictionary.cases.challenge)}</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">{t(item.challenge)}</p>
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-950">{t(dictionary.cases.solution)}</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">{t(item.approach)}</p>
              </div>
            </div>

            {related.length > 0 && (
              <div className="mt-10 border-t border-slate-200 pt-8">
                <h3 className="text-base font-bold text-slate-950">
                  {locale === "zh" ? "案例关联产品与工艺" : "Related Tooling & Components"}
                </h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {related.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/products/${p.slug}`}
                      className="flex items-center justify-between rounded-xl border border-slate-200 p-4 transition hover:border-blue-300"
                    >
                      <div>
                        <div className="font-mono text-xs text-blue-600">{p.sku}</div>
                        <div className="mt-0.5 text-sm font-bold text-slate-900">{t(p.name)}</div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-slate-400" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8 flex items-center justify-between rounded-2xl bg-blue-50 p-5">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-blue-950">
                <CheckCircle2 className="h-5 w-5 text-blue-600" />
                <span>
                  {locale === "zh" ? "有类似结构件开模或工艺降本需求？" : "Have a similar part optimization project?"}
                </span>
              </div>
              <Link
                href="/contact"
                className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
              >
                {t(dictionary.nav.requestQuote)}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
