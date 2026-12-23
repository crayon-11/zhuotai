"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Check, Scale, Search } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useCompare } from "@/context/CompareContext";
import { dictionary } from "@/i18n/dictionary";
import { products, type ProductCategory } from "@/data/products";

export function ProductsClient() {
  const { t, locale } = useLanguage();
  const { toggleCompare, isSelected } = useCompare();
  const searchParams = useSearchParams();
  const router = useRouter();

  const paramCat = searchParams.get("category");
  const category: "all" | ProductCategory =
    paramCat === "molds" || paramCat === "sewing-parts" || paramCat === "lost-wax"
      ? paramCat
      : "all";

  const [query, setQuery] = useState("");

  const handleCategoryChange = (next: "all" | ProductCategory) => {
    if (next === "all") {
      router.replace("/products", { scroll: false });
    } else {
      router.replace(`/products?category=${next}`, { scroll: false });
    }
  };

  const categories: { id: "all" | ProductCategory; label: { zh: string; en: string } }[] = [
    { id: "all", label: dictionary.products.allCategories },
    { id: "lost-wax", label: dictionary.products.catLostWax },
    { id: "sewing-parts", label: dictionary.products.catSewing },
    { id: "molds", label: dictionary.products.catMolds },
  ];

  const filtered = products.filter((p) => {
    if (category !== "all" && p.category !== category) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.zh.toLowerCase().includes(q) ||
      p.name.en.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.keySpecs.material.zh.toLowerCase().includes(q) ||
      p.keySpecs.material.en.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-slate-50 pb-20">
      {/* Header Banner */}
      <section className="border-b border-slate-200 bg-[#0B1220] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold tracking-wider text-cyan-400 uppercase">
            {locale === "zh" ? "精密工程产品目录" : "ENGINEERING CATALOG"}
          </div>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{t(dictionary.products.pageTitle)}</h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            {t(dictionary.products.pageSubtitle)}
          </p>
        </div>
      </section>

      {/* Filter Toolbar */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:flex-row md:items-center">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.id)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  category === cat.id
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {t(cat.label)}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t(dictionary.products.searchPlaceholder)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Product Grid */}
        {filtered.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center text-sm text-slate-500">
            {t(dictionary.products.emptyState)}
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => {
              const selected = isSelected(product.slug);
              return (
                <div
                  key={product.slug}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-blue-300 hover:shadow-lg"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <img
                      src={product.image}
                      alt={t(product.name)}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    {product.badge && (
                      <span className="absolute top-3 left-3 rounded-full bg-slate-950/85 px-2.5 py-1 text-[11px] font-semibold text-white">
                        {t(product.badge)}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => toggleCompare(product.slug)}
                      className={`absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold shadow-sm backdrop-blur transition ${
                        selected
                          ? "bg-blue-600 text-white"
                          : "bg-white/95 text-slate-700 hover:bg-white hover:text-blue-600"
                      }`}
                    >
                      {selected ? <Check className="h-3.5 w-3.5" /> : <Scale className="h-3.5 w-3.5" />}
                      <span>
                        {selected
                          ? t(dictionary.products.addedToCompare)
                          : t(dictionary.products.addToCompare)}
                      </span>
                    </button>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-blue-600">{t(product.categoryLabel)}</span>
                        <span className="font-mono text-slate-400">{product.sku}</span>
                      </div>
                      <h2 className="mt-1.5 text-base font-bold text-slate-950">{t(product.name)}</h2>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {t(product.shortDesc)}
                      </p>

                      <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs">
                        <div className="flex justify-between">
                          <span className="text-slate-400">{locale === "zh" ? "公差" : "Tolerance"}</span>
                          <span className="font-mono font-semibold text-slate-900">
                            {product.keySpecs.tolerance}
                          </span>
                        </div>
                        <div className="flex justify-between gap-2">
                          <span className="shrink-0 text-slate-400">
                            {locale === "zh" ? "材料" : "Material"}
                          </span>
                          <span className="truncate font-medium text-slate-800">
                            {t(product.keySpecs.material)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">{locale === "zh" ? "周期" : "Lead Time"}</span>
                          <span className="font-medium text-slate-800">
                            {t(product.keySpecs.leadTime)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                      <Link
                        href={`/products/${product.slug}`}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
                      >
                        <span>{t(dictionary.products.viewDetails)}</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link
                        href={`/contact?product=${encodeURIComponent(product.sku)}`}
                        className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-600"
                      >
                        {locale === "zh" ? "询价" : "Quote"}
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
