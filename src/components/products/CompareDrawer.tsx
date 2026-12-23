"use client";

import React from "react";
import Link from "next/link";
import { X, Scale, ArrowRight } from "lucide-react";
import { useCompare } from "@/context/CompareContext";
import { useLanguage } from "@/context/LanguageContext";
import { products } from "@/data/products";
import { dictionary } from "@/i18n/dictionary";

export function CompareDrawer() {
  const { compareSlugs, isModalOpen, setIsModalOpen, removeCompare, clearCompare } = useCompare();
  const { t, locale } = useLanguage();

  const selectedProducts = products.filter((p) => compareSlugs.includes(p.slug));

  if (selectedProducts.length === 0) return null;

  return (
    <>
      {/* Floating Bottom Bar */}
      <div className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2 rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-2xl backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
              <Scale className="h-4 w-4 text-blue-600" />
              <span>
                {t(dictionary.products.compareBarTitle)} ({selectedProducts.length}/3)
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {selectedProducts.map((item) => (
                <span
                  key={item.slug}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                >
                  <span className="max-w-[140px] truncate">{t(item.name)}</span>
                  <button
                    type="button"
                    onClick={() => removeCompare(item.slug)}
                    aria-label="Remove"
                    className="text-slate-400 hover:text-slate-700"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={clearCompare}
              className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-700"
            >
              {t(dictionary.products.clearCompare)}
            </button>
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              {t(dictionary.products.compareNow)}
            </button>
          </div>
        </div>
      </div>

      {/* Side-by-side Spec Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="max-h-[85vh] w-full max-w-4xl overflow-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-950">
                  {t(dictionary.products.compareBarTitle)}
                </h3>
                <p className="text-xs text-slate-500">
                  {locale === "zh"
                    ? "横向对比模具材质、加工公差、表面处理与交付周期"
                    : "Side-by-side comparison of alloys, tolerances, surface finish, and lead times"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="w-36 py-3 pr-4 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                      {locale === "zh" ? "参数维度" : "Parameter"}
                    </th>
                    {selectedProducts.map((p) => (
                      <th key={p.slug} className="px-3 py-3 align-top">
                        <div className="text-xs font-semibold text-blue-600">{p.sku}</div>
                        <div className="mt-0.5 text-sm font-bold text-slate-900">{t(p.name)}</div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                  <tr>
                    <td className="py-3 pr-4 font-medium text-slate-500">
                      {locale === "zh" ? "产品分类" : "Category"}
                    </td>
                    {selectedProducts.map((p) => (
                      <td key={p.slug} className="px-3 py-3 text-slate-800">
                        {t(p.categoryLabel)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-slate-500">
                      {locale === "zh" ? "核心精度" : "Tolerance"}
                    </td>
                    {selectedProducts.map((p) => (
                      <td key={p.slug} className="px-3 py-3 font-mono font-semibold text-blue-700">
                        {p.keySpecs.tolerance}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-slate-500">
                      {locale === "zh" ? "常用材质" : "Material"}
                    </td>
                    {selectedProducts.map((p) => (
                      <td key={p.slug} className="px-3 py-3 text-slate-800">
                        {t(p.keySpecs.material)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-slate-500">
                      {locale === "zh" ? "表面工艺" : "Surface"}
                    </td>
                    {selectedProducts.map((p) => (
                      <td key={p.slug} className="px-3 py-3 text-slate-800">
                        {t(p.keySpecs.surface)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-slate-500">
                      {locale === "zh" ? "寿命 / 评级" : "Rating / Life"}
                    </td>
                    {selectedProducts.map((p) => (
                      <td key={p.slug} className="px-3 py-3 text-slate-800">
                        {t(p.keySpecs.lifeOrRating)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-slate-500">
                      {locale === "zh" ? "交付周期" : "Lead Time"}
                    </td>
                    {selectedProducts.map((p) => (
                      <td key={p.slug} className="px-3 py-3 text-slate-800">
                        {t(p.keySpecs.leadTime)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-4 pr-4" />
                    {selectedProducts.map((p) => (
                      <td key={p.slug} className="px-3 py-4">
                        <Link
                          href={`/contact?product=${encodeURIComponent(p.sku)}`}
                          onClick={() => setIsModalOpen(false)}
                          className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-600"
                        >
                          <span>{t(dictionary.products.requestSample)}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
