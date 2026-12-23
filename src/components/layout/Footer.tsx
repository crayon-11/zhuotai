"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, CheckCircle2, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { dictionary } from "@/i18n/dictionary";
import { siteData } from "@/data/site";

export function Footer() {
  const { t, locale } = useLanguage();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-slate-800 bg-[#0B1220] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 7l8-4 8 4v10l-8 4-8-4V7z" />
                  <path d="M12 3v18M4 7l8 4 8-4" />
                </svg>
              </div>
              <div>
                <div className="text-base font-bold text-white">{t(dictionary.brand.name)}</div>
                <div className="text-xs text-slate-400">{t(dictionary.brand.tagline)}</div>
              </div>
            </div>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              {t(dictionary.brand.fullName)} —{" "}
              {locale === "zh"
                ? "专注高精度脱蜡压蜡模、工业缝纫机核心耐磨配件与硅溶胶精密铸造一站式交付。"
                : "Your vertically integrated partner for precision lost-wax dies, sewing machine components, and CNC-finished molds."}
            </p>

            <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
              <div className="text-sm font-semibold text-white">{t(dictionary.footer.newsletterTitle)}</div>
              <p className="mt-1 text-xs text-slate-400">{t(dictionary.footer.newsletterDesc)}</p>
              {subscribed ? (
                <div className="mt-3 flex items-center gap-2 text-xs font-medium text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{t(dictionary.footer.newsletterThanks)}</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="mt-3 flex gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t(dictionary.footer.newsletterPlaceholder)}
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="shrink-0 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-500"
                  >
                    {t(dictionary.footer.newsletterBtn)}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <div className="text-xs font-semibold tracking-wider text-white uppercase">
                {t(dictionary.nav.products)}
              </div>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/products?category=lost-wax" className="hover:text-white">
                    {t(dictionary.products.catLostWax)}
                  </Link>
                </li>
                <li>
                  <Link href="/products?category=sewing-parts" className="hover:text-white">
                    {t(dictionary.products.catSewing)}
                  </Link>
                </li>
                <li>
                  <Link href="/products?category=molds" className="hover:text-white">
                    {t(dictionary.products.catMolds)}
                  </Link>
                </li>
                <li>
                  <Link href="/solutions" className="inline-flex items-center gap-1 hover:text-white">
                    {t(dictionary.nav.solutions)}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-xs font-semibold tracking-wider text-white uppercase">
                {locale === "zh" ? "企业与洞察" : "Company"}
              </div>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/about" className="hover:text-white">
                    {t(dictionary.nav.about)}
                  </Link>
                </li>
                <li>
                  <Link href="/cases" className="hover:text-white">
                    {t(dictionary.nav.cases)}
                  </Link>
                </li>
                <li>
                  <Link href="/news" className="hover:text-white">
                    {t(dictionary.nav.news)}
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white">
                    {t(dictionary.nav.contact)}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <div className="text-xs font-semibold tracking-wider text-white uppercase">
                {locale === "zh" ? "快速联络" : "Direct Contact"}
              </div>
              <ul className="mt-4 space-y-3 text-xs text-slate-400">
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                  <span>{t(siteData.offices[0].address)}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-blue-400" />
                  <span>{siteData.offices[0].phone}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-blue-400" />
                  <span>{siteData.offices[0].email}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row">
          <div>{t(dictionary.footer.rights)}</div>
          <div className="flex items-center gap-5">
            <span>ISO 9001:2015</span>
            <span>{locale === "zh" ? "浙ICP备2026008812号（示例）" : "Precision Manufacturing"}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
