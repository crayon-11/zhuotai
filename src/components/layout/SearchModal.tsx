"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X, ArrowRight, Box, Layers, Briefcase, FileText } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { dictionary } from "@/i18n/dictionary";
import { products } from "@/data/products";
import { solutions } from "@/data/solutions";
import { caseStudies } from "@/data/cases";
import { newsArticles } from "@/data/news";

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  if (!open) return null;
  return <SearchModalInner onClose={onClose} />;
}

function SearchModalInner({ onClose }: { onClose: () => void }) {
  const { t, locale } = useLanguage();
  const router = useRouter();
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const q = query.trim().toLowerCase();

  const matchedProducts = products.filter(
    (p) =>
      !q ||
      p.name.zh.toLowerCase().includes(q) ||
      p.name.en.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.shortDesc.zh.toLowerCase().includes(q) ||
      p.shortDesc.en.toLowerCase().includes(q)
  );

  const matchedSolutions = solutions.filter(
    (s) =>
      !q ||
      s.title.zh.toLowerCase().includes(q) ||
      s.title.en.toLowerCase().includes(q) ||
      s.subtitle.zh.toLowerCase().includes(q) ||
      s.subtitle.en.toLowerCase().includes(q)
  );

  const matchedCases = caseStudies.filter(
    (c) =>
      !q ||
      c.title.zh.toLowerCase().includes(q) ||
      c.title.en.toLowerCase().includes(q) ||
      c.summary.zh.toLowerCase().includes(q) ||
      c.summary.en.toLowerCase().includes(q)
  );

  const matchedNews = newsArticles.filter(
    (n) =>
      !q ||
      n.title.zh.toLowerCase().includes(q) ||
      n.title.en.toLowerCase().includes(q) ||
      n.excerpt.zh.toLowerCase().includes(q) ||
      n.excerpt.en.toLowerCase().includes(q)
  );

  const navigate = (href: string) => {
    onClose();
    router.push(href);
  };

  const hasResults =
    matchedProducts.length + matchedSolutions.length + matchedCases.length + matchedNews.length > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 p-4 pt-16 backdrop-blur-sm sm:pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5">
          <Search className="h-5 w-5 text-slate-400" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t(dictionary.nav.searchPlaceholder)}
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none sm:text-base"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[65vh] space-y-5 overflow-y-auto p-4">
          {!hasResults && (
            <div className="py-10 text-center text-sm text-slate-500">
              {locale === "zh" ? "未找到匹配的模具、配件或技术文档" : "No matching molds, parts, or articles found."}
            </div>
          )}

          {matchedProducts.length > 0 && (
            <div>
              <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <Box className="h-3.5 w-3.5" />
                {t(dictionary.nav.products)}
              </div>
              <div className="space-y-1">
                {matchedProducts.slice(0, 4).map((item) => (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => navigate(`/products/${item.slug}`)}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition hover:bg-slate-50"
                  >
                    <div>
                      <div className="text-sm font-medium text-slate-900">{t(item.name)}</div>
                      <div className="text-xs text-slate-500">
                        {item.sku} · {t(item.categoryLabel)} · {item.keySpecs.tolerance}
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchedSolutions.length > 0 && (
            <div>
              <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <Layers className="h-3.5 w-3.5" />
                {t(dictionary.nav.solutions)}
              </div>
              <div className="space-y-1">
                {matchedSolutions.slice(0, 3).map((item) => (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => navigate(`/solutions/${item.slug}`)}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition hover:bg-slate-50"
                  >
                    <div>
                      <div className="text-sm font-medium text-slate-900">{t(item.title)}</div>
                      <div className="line-clamp-1 text-xs text-slate-500">{t(item.subtitle)}</div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchedCases.length > 0 && (
            <div>
              <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <Briefcase className="h-3.5 w-3.5" />
                {t(dictionary.nav.cases)}
              </div>
              <div className="space-y-1">
                {matchedCases.slice(0, 3).map((item) => (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => navigate(`/cases/${item.slug}`)}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition hover:bg-slate-50"
                  >
                    <div>
                      <div className="text-sm font-medium text-slate-900">{t(item.title)}</div>
                      <div className="text-xs text-slate-500">{t(item.industryLabel)}</div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchedNews.length > 0 && (
            <div>
              <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <FileText className="h-3.5 w-3.5" />
                {t(dictionary.nav.news)}
              </div>
              <div className="space-y-1">
                {matchedNews.slice(0, 3).map((item) => (
                  <Link
                    key={item.slug}
                    href={`/news/${item.slug}`}
                    onClick={onClose}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition hover:bg-slate-50"
                  >
                    <div>
                      <div className="text-sm font-medium text-slate-900">{t(item.title)}</div>
                      <div className="text-xs text-slate-500">
                        {item.date} · {t(item.categoryLabel)}
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
