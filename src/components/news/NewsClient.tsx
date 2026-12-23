"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, Search } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { dictionary } from "@/i18n/dictionary";
import { newsArticles, type NewsCategory } from "@/data/news";

export function NewsClient() {
  const { t, locale } = useLanguage();
  const [cat, setCat] = useState<"all" | NewsCategory>("all");
  const [query, setQuery] = useState("");

  const tabs: { id: "all" | NewsCategory; label: { zh: string; en: string } }[] = [
    { id: "all", label: dictionary.news.allNews },
    { id: "tech", label: dictionary.news.catTech },
    { id: "company", label: dictionary.news.catCompany },
    { id: "whitepaper", label: dictionary.news.catWhitepaper },
  ];

  const filtered = newsArticles.filter((a) => {
    if (cat !== "all" && a.category !== cat) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      a.title.zh.toLowerCase().includes(q) ||
      a.title.en.toLowerCase().includes(q) ||
      a.excerpt.zh.toLowerCase().includes(q) ||
      a.excerpt.en.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-slate-50 pb-20">
      <section className="border-b border-slate-200 bg-[#0B1220] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold tracking-wider text-cyan-400 uppercase">
            {locale === "zh" ? "技术专栏与动态" : "INSIGHTS & NEWS"}
          </div>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{t(dictionary.news.pageTitle)}</h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            {t(dictionary.news.pageSubtitle)}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:flex-row md:items-center">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCat(tab.id)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  cat === tab.id
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {t(tab.label)}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={locale === "zh" ? "检索文章关键词..." : "Search articles..."}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filtered.map((article) => (
            <Link
              key={article.slug}
              href={`/news/${article.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-blue-300 hover:shadow-lg"
            >
              <div className="aspect-[16/9] overflow-hidden bg-slate-100">
                <img
                  src={article.image}
                  alt={t(article.title)}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    <span className="rounded bg-blue-50 px-2.5 py-0.5 font-semibold text-blue-700">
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
                  <h2 className="mt-3 text-lg font-bold text-slate-950 group-hover:text-blue-700">
                    {t(article.title)}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{t(article.excerpt)}</p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-blue-600">
                  <span>{t(dictionary.news.readMore)}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
