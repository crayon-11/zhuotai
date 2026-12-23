"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, FileSpreadsheet, Scale, Check, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useCompare } from "@/context/CompareContext";
import { dictionary } from "@/i18n/dictionary";
import type { Product } from "@/data/products";

export function ProductDetailClient({ product }: { product: Product }) {
  const { t, locale } = useLanguage();
  const { toggleCompare, isSelected } = useCompare();
  const [datasheetOpen, setDatasheetOpen] = useState(false);

  const selected = isSelected(product.slug);

  return (
    <div className="bg-slate-50 pb-20">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-600"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{t(dictionary.products.backToList)}</span>
          </Link>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="grid gap-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:grid-cols-12 lg:p-10">
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
              <img
                src={product.image}
                alt={t(product.name)}
                className="aspect-[4/3] w-full object-cover"
              />
              {product.badge && (
                <span className="absolute top-4 left-4 rounded-full bg-slate-950/85 px-3 py-1 text-xs font-semibold text-white">
                  {t(product.badge)}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex items-center gap-3 text-xs">
                <span className="rounded-md bg-blue-50 px-2.5 py-1 font-semibold text-blue-700">
                  {t(product.categoryLabel)}
                </span>
                <span className="font-mono text-slate-500">SKU: {product.sku}</span>
              </div>

              <h1 className="mt-3 text-2xl font-bold text-slate-950 sm:text-3xl">
                {t(product.name)}
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                {t(product.shortDesc)}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-4 text-xs sm:text-sm">
                <div>
                  <span className="text-slate-400">{locale === "zh" ? "公差等级" : "Tolerance"}</span>
                  <div className="mt-0.5 font-mono font-bold text-blue-700">
                    {product.keySpecs.tolerance}
                  </div>
                </div>
                <div>
                  <span className="text-slate-400">{locale === "zh" ? "交付周期" : "Lead Time"}</span>
                  <div className="mt-0.5 font-semibold text-slate-900">
                    {t(product.keySpecs.leadTime)}
                  </div>
                </div>
                <div>
                  <span className="text-slate-400">{locale === "zh" ? "核心材质" : "Material"}</span>
                  <div className="mt-0.5 font-semibold text-slate-900">
                    {t(product.keySpecs.material)}
                  </div>
                </div>
                <div>
                  <span className="text-slate-400">{locale === "zh" ? "寿命 / 评级" : "Rating / Life"}</span>
                  <div className="mt-0.5 font-semibold text-slate-900">
                    {t(product.keySpecs.lifeOrRating)}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/contact?product=${encodeURIComponent(product.sku)}`}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
              >
                <span>{t(dictionary.products.requestSample)}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() => setDatasheetOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
              >
                <FileSpreadsheet className="h-4 w-4 text-blue-600" />
                <span>{t(dictionary.products.downloadDatasheet)}</span>
              </button>
              <button
                type="button"
                onClick={() => toggleCompare(product.slug)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                  selected
                    ? "border-blue-600 bg-blue-50 text-blue-700"
                    : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {selected ? <Check className="h-4 w-4" /> : <Scale className="h-4 w-4" />}
                <span>
                  {selected
                    ? t(dictionary.products.addedToCompare)
                    : t(dictionary.products.addToCompare)}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold text-slate-950">
                {t(dictionary.products.highlightsTitle)}
              </h2>
              <ul className="mt-4 space-y-3">
                {product.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                    <span>{t(h)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold text-slate-950">
                {t(dictionary.products.applicationsTitle)}
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {product.applications.map((app, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-800"
                  >
                    {t(app)}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold text-slate-950">{t(dictionary.products.specsTitle)}</h2>
              <div className="mt-4 divide-y divide-slate-100">
                {product.specTable.map((row, idx) => (
                  <div key={idx} className="py-3 text-sm">
                    <div className="text-xs font-medium text-slate-400">{t(row.label)}</div>
                    <div className="mt-0.5 font-semibold text-slate-900">{t(row.value)}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Datasheet Preview Modal */}
      {datasheetOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={() => setDatasheetOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <div className="font-mono text-xs font-semibold text-blue-600">{product.sku} · DATASHEET</div>
                <h3 className="mt-0.5 text-base font-bold text-slate-950">{t(product.name)}</h3>
              </div>
              <button
                type="button"
                onClick={() => setDatasheetOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-2 text-xs sm:text-sm">
              {product.specTable.map((row, i) => (
                <div key={i} className="flex justify-between gap-4 border-b border-slate-100 py-2">
                  <span className="text-slate-500">{t(row.label)}</span>
                  <span className="text-right font-medium text-slate-900">{t(row.value)}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDatasheetOpen(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                {locale === "zh" ? "关闭" : "Close"}
              </button>
              <Link
                href={`/contact?product=${encodeURIComponent(product.sku)}`}
                onClick={() => setDatasheetOpen(false)}
                className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
              >
                {locale === "zh" ? "索取完整 CAD / 报价单" : "Request Full CAD / Quote"}
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
