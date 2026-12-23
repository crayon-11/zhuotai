"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { dictionary } from "@/i18n/dictionary";
import { newsArticles, type NewsArticle } from "@/data/news";

export function NewsDetailClient({ article }: { article: NewsArticle }) {
  const { t } = useLanguage();
  const related = newsArticles.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <div className="bg-slate-50 pb-20">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-4 sm:px-6">
          <Link
            href="/news"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-600"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{t(dictionary.news.backToNews)}</span>
          </Link>
        </div>
      </div>

      <article className="mx-auto max-w-4xl px-4 pt-8 sm:px-6">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="aspect-[21/9] overflow-hidden bg-slate-100">
            <img src={article.image} alt={t(article.title)} className="h-full w-full object-cover" />
          </div>
          <div className="p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
              <span className="rounded bg-blue-50 px-2.5 py-1 font-semibold text-blue-700">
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

            <h1 className="mt-4 text-2xl font-bold text-slate-950 sm:text-3xl">
              {t(article.title)}
            </h1>
            <p className="mt-4 rounded-xl border-l-4 border-blue-600 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
              {t(article.excerpt)}
            </p>

            <div className="mt-8 space-y-8">
              {article.sections.map((sec, idx) => (
                <section key={idx}>
                  <h2 className="text-lg font-bold text-slate-950">{t(sec.heading)}</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-700 sm:text-base">
                    {t(sec.body)}
                  </p>
                </section>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10">
          <h3 className="text-lg font-bold text-slate-950">{t(dictionary.news.relatedNews)}</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/news/${item.slug}`}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300"
              >
                <div className="text-xs font-semibold text-blue-600">{t(item.categoryLabel)}</div>
                <div className="mt-1.5 text-sm font-bold text-slate-950">{t(item.title)}</div>
                <div className="mt-2 text-xs text-slate-400">{item.date}</div>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}
