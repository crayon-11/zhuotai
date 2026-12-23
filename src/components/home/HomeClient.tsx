"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Cog,
  Cpu,
  Flame,
  ShieldCheck,
  Sparkles,
  Calendar,
  Clock,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { dictionary } from "@/i18n/dictionary";
import { siteData } from "@/data/site";
import { products, type ProductCategory } from "@/data/products";
import { caseStudies } from "@/data/cases";
import { newsArticles } from "@/data/news";
import { ProcessArchitectureSvg } from "@/components/shared/ProcessArchitectureSvg";

export function HomeClient() {
  const { t, locale } = useLanguage();
  const [activeTab, setActiveTab] = useState<ProductCategory>("lost-wax");

  const tabOptions: { key: ProductCategory; label: { zh: string; en: string }; icon: React.ReactNode }[] = [
    { key: "lost-wax", label: dictionary.products.catLostWax, icon: <Flame className="h-4 w-4" /> },
    { key: "sewing-parts", label: dictionary.products.catSewing, icon: <Cog className="h-4 w-4" /> },
    { key: "molds", label: dictionary.products.catMolds, icon: <Cpu className="h-4 w-4" /> },
  ];

  const activeProducts = products.filter((p) => p.category === activeTab);

  return (
    <div className="flex flex-col">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-[#0B1220] text-white">
        <div className="bg-engineering-grid-dark pointer-events-none absolute inset-0 opacity-70" />
        <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3.5 py-1.5 text-xs font-medium text-blue-300">
              <ShieldCheck className="h-4 w-4 text-cyan-400" />
              <span>{t(dictionary.home.heroBadge)}</span>
            </div>

            <h1 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.16]">
              {t(dictionary.home.heroTitle)}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {t(dictionary.home.heroSubtitle)}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500"
              >
                <span>{t(dictionary.home.heroPrimaryCta)}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-6 py-3.5 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-800"
              >
                <span>{t(dictionary.home.heroSecondaryCta)}</span>
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-800/80 pt-6">
              <div>
                <div className="font-mono text-xl font-bold text-cyan-400 sm:text-2xl">±0.003mm</div>
                <div className="mt-1 text-xs text-slate-400">{t(dictionary.home.heroStat1Label)}</div>
              </div>
              <div>
                <div className="font-mono text-xl font-bold text-white sm:text-2xl">1,800+</div>
                <div className="mt-1 text-xs text-slate-400">{t(dictionary.home.heroStat2Label)}</div>
              </div>
              <div>
                <div className="font-mono text-xl font-bold text-white sm:text-2xl">5,500 RPM</div>
                <div className="mt-1 text-xs text-slate-400">{t(dictionary.home.heroStat3Label)}</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-900 shadow-2xl">
              <img
                src="/images/hero-precision.jpg"
                alt={t(dictionary.brand.name)}
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="border-t border-slate-800 bg-slate-950/90 p-4 backdrop-blur">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-cyan-400">
                    {locale === "zh" ? "五轴 CNC + 硅溶胶脱蜡 + 三坐标" : "5-Axis CNC + Silica-Sol + CMM"}
                  </span>
                  <span className="font-mono text-slate-400">ISO 9001:2015</span>
                </div>
                <p className="mt-1 text-xs text-slate-300">
                  {locale === "zh"
                    ? "支持 STEP / IGES / XT 图纸 24 小时 DFM 可制造性评估与阶梯打样"
                    : "24h DFM review & tiered quoting for STEP / IGES / XT CAD models"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Metrics Strip */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteData.metrics.map((m) => (
              <div
                key={m.value}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
              >
                <div className="font-mono text-3xl font-bold text-blue-600 tabular-nums">{m.value}</div>
                <div className="mt-2 text-sm font-bold text-slate-900">{t(m.label)}</div>
                <div className="mt-1 text-xs text-slate-500">{t(m.detail)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Interactive Products & Capabilities Bento */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-blue-600 uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{t(dictionary.home.productsSectionBadge)}</span>
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                {t(dictionary.home.productsSectionTitle)}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {t(dictionary.home.productsSectionDesc)}
              </p>
            </div>

            <div className="inline-flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-slate-50 p-1.5">
              {tabOptions.map((tab) => {
                const isActive = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveTab(tab.key)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                      isActive
                        ? "bg-blue-600 text-white shadow-sm"
                        : "text-slate-600 hover:bg-white hover:text-slate-900"
                    }`}
                  >
                    {tab.icon}
                    <span>{t(tab.label)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {activeProducts.map((product) => (
              <div
                key={product.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-blue-300 hover:shadow-lg"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
                  <img
                    src={product.image}
                    alt={t(product.name)}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  {product.badge && (
                    <span className="absolute top-3 left-3 rounded-full bg-slate-950/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                      {t(product.badge)}
                    </span>
                  )}
                  <span className="absolute right-3 bottom-3 rounded-lg bg-white/90 px-2.5 py-1 font-mono text-xs font-semibold text-slate-800 backdrop-blur">
                    {product.sku}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="text-xs font-semibold text-blue-600">{t(product.categoryLabel)}</div>
                    <h3 className="mt-1.5 text-lg font-bold text-slate-950">{t(product.name)}</h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
                      {t(product.shortDesc)}
                    </p>

                    <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3 text-xs">
                      <div>
                        <span className="text-slate-400">{locale === "zh" ? "加工精度" : "Tolerance"}</span>
                        <div className="mt-0.5 font-mono font-semibold text-slate-900">
                          {product.keySpecs.tolerance}
                        </div>
                      </div>
                      <div>
                        <span className="text-slate-400">{locale === "zh" ? "交付周期" : "Lead Time"}</span>
                        <div className="mt-0.5 font-semibold text-slate-900">
                          {t(product.keySpecs.leadTime)}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
                    >
                      <span>{t(dictionary.products.viewDetails)}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href={`/contact?product=${encodeURIComponent(product.sku)}`}
                      className="text-xs font-medium text-slate-500 hover:text-slate-900"
                    >
                      {t(dictionary.products.requestSample)}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-blue-400 hover:text-blue-700"
            >
              <span>{t(dictionary.nav.viewAllProducts)}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Engineering Workflow Architecture */}
      <section className="bg-engineering-grid border-y border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="text-xs font-semibold tracking-wider text-blue-600 uppercase">
                {t(dictionary.home.workflowBadge)}
              </div>
              <h2 className="mt-1.5 text-2xl font-bold text-slate-950 sm:text-3xl">
                {t(dictionary.home.workflowTitle)}
              </h2>
            </div>
            <Link
              href="/solutions"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              <span>{t(dictionary.nav.viewAllSolutions)}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ProcessArchitectureSvg />
        </div>
      </section>

      {/* 5. Industry Applications */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold tracking-wider text-blue-600 uppercase">
              {t(dictionary.home.industriesBadge)}
            </div>
            <h2 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">
              {t(dictionary.home.industriesTitle)}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteData.industries.map((ind) => {
              const titleText =
                typeof ind.title === "string"
                  ? locale === "zh"
                    ? ind.title
                    : ind.titleEn ?? ind.title
                  : t(ind.title);
              return (
                <div
                  key={ind.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/50 p-6 transition hover:border-blue-200 hover:bg-white hover:shadow-md"
                >
                  <div>
                    <div className="inline-flex rounded-lg bg-blue-50 px-2.5 py-1 font-mono text-xs font-semibold text-blue-700">
                      {t(ind.stat)}
                    </div>
                    <h3 className="mt-4 text-base font-bold text-slate-950">{titleText}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {t(ind.desc)}
                    </p>
                  </div>
                  <Link
                    href="/solutions"
                    className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700"
                  >
                    <span>{locale === "zh" ? "查看工艺方案" : "View Process"}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Featured Cases & Testimonials */}
      <section className="border-t border-slate-200 bg-slate-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="text-xs font-semibold tracking-wider text-cyan-400 uppercase">
                {t(dictionary.home.casesBadge)}
              </div>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                {t(dictionary.home.casesTitle)}
              </h2>
            </div>
            <Link
              href="/cases"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-400 hover:text-cyan-300"
            >
              <span>{locale === "zh" ? "查看全部客户案例" : "All Case Studies"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {caseStudies.slice(0, 2).map((c) => (
              <Link
                key={c.slug}
                href={`/cases/${c.slug}`}
                className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 transition hover:border-blue-500/60"
              >
                <div className="bg-slate-800"><img src={c.image} alt={t(c.title)} className="block h-auto w-full object-contain" /></div>
                <div className="p-6">
                  <div className="text-xs font-semibold text-cyan-400">{t(c.industryLabel)}</div>
                  <h3 className="mt-1.5 text-lg font-bold text-white group-hover:text-blue-300">
                    {t(c.title)}
                  </h3>
                  <p className="mt-2 text-sm text-slate-400">{t(c.summary)}</p>
                  <div className="mt-5 grid grid-cols-3 gap-3 border-t border-slate-800 pt-4">
                    {c.results.map((r) => (
                      <div key={r.metric}>
                        <div className="font-mono text-lg font-bold text-white">{r.metric}</div>
                        <div className="text-[11px] text-slate-400">{t(r.label)}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>


        </div>
      </section>

      {/* 7. Latest Technical Insights */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="text-xs font-semibold tracking-wider text-blue-600 uppercase">
                {t(dictionary.home.newsBadge)}
              </div>
              <h2 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">
                {t(dictionary.home.newsTitle)}
              </h2>
            </div>
            <Link
              href="/news"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              <span>{locale === "zh" ? "浏览全部技术文章" : "All Technical Articles"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {newsArticles.slice(0, 3).map((article) => (
              <Link
                key={article.slug}
                href={`/news/${article.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-blue-300 hover:shadow-md"
              >
                <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={article.image}
                    alt={t(article.title)}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center gap-3 text-xs text-slate-500">
                      <span className="rounded bg-blue-50 px-2 py-0.5 font-semibold text-blue-700">
                        {t(article.categoryLabel)}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {article.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {article.readTime} {t(dictionary.news.minRead)}
                      </span>
                    </div>
                    <h3 className="mt-3 line-clamp-2 text-base font-bold text-slate-950 group-hover:text-blue-700">
                      {t(article.title)}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
                      {t(article.excerpt)}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-600">
                    <span>{t(dictionary.news.readMore)}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Bottom Conversion CTA */}
      <section className="border-t border-slate-200 bg-gradient-to-br from-blue-700 via-blue-800 to-slate-900 py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-300 uppercase">
              <CheckCircle2 className="h-4 w-4" />
              <span>{locale === "zh" ? "24小时工程评估响应" : "24-Hour Engineering Review"}</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">{t(dictionary.home.ctaBannerTitle)}</h2>
            <p className="mt-3 text-sm leading-relaxed text-blue-100 sm:text-base">
              {t(dictionary.home.ctaBannerDesc)}
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-blue-900 shadow-lg transition hover:bg-blue-50"
          >
            <span>{t(dictionary.home.ctaBannerBtn)}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
