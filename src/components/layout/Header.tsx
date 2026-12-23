"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Globe, Menu, Search, X, ArrowRight, Cpu, Cog, Flame } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { dictionary } from "@/i18n/dictionary";
import { products } from "@/data/products";
import { solutions } from "@/data/solutions";
import { SearchModal } from "./SearchModal";

export function Header() {
  const { locale, toggleLocale, t } = useLanguage();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const closeMenus = () => {
    setMobileOpen(false);
    setMegaOpen(false);
  };

  const navLinks = [
    { href: "/", label: dictionary.nav.home },
    { href: "/products", label: dictionary.nav.products, hasMega: true },
    { href: "/solutions", label: dictionary.nav.solutions },
    { href: "/cases", label: dictionary.nav.cases },
    { href: "/about", label: dictionary.nav.about },
    { href: "/news", label: dictionary.nav.news },
    { href: "/contact", label: dictionary.nav.contact },
  ];

  return (
    <>
      <header
        className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md"
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-950 text-white shadow-sm">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 7l8-4 8 4v10l-8 4-8-4V7z" className="text-blue-400" />
                <path d="M12 3v18M4 7l8 4 8-4" />
              </svg>
            </div>
            <div className="leading-tight">
              <div className="text-base font-bold tracking-tight text-slate-950">
                {t(dictionary.brand.name)}
              </div>
              <div className="hidden text-[10px] font-medium tracking-wider text-slate-500 uppercase sm:block">
                {locale === "zh" ? "模具 · 缝制配件 · 脱蜡模" : "MOLDS · SEWING PARTS · LOST-WAX"}
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <div
                  key={item.href}
                  onMouseEnter={() => {
                    if (item.hasMega) setMegaOpen(true);
                    else setMegaOpen(false);
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={closeMenus}
                    className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition ${
                      active
                        ? "bg-blue-50 text-blue-700"
                        : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                    }`}
                  >
                    {t(item.label)}
                    {item.hasMega && <ChevronDown className="h-3.5 w-3.5 opacity-60" />}
                  </Link>
                </div>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-500 transition hover:border-slate-300 hover:bg-white sm:inline-flex"
            >
              <Search className="h-3.5 w-3.5" />
              <span>{t(dictionary.nav.searchShort)}</span>
              <kbd className="rounded bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-400 ring-1 ring-slate-200">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 sm:hidden"
            >
              <Search className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={toggleLocale}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{locale === "zh" ? "EN" : "中文"}</span>
            </button>

            <Link
              href="/contact"
              className="hidden rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700 md:inline-flex"
            >
              {t(dictionary.nav.requestQuote)}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu */}
        {megaOpen && (
          <div className="hidden border-t border-slate-200 bg-white/98 shadow-xl lg:block">
            <div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-8 py-6">
              <div className="col-span-7">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                    {t(dictionary.nav.megaProductsTitle)}
                  </span>
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700"
                  >
                    {t(dictionary.nav.viewAllProducts)} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {products.slice(0, 4).map((p) => (
                    <Link
                      key={p.slug}
                      href={`/products/${p.slug}`}
                      className="group rounded-xl border border-slate-100 bg-slate-50/70 p-3 transition hover:border-blue-200 hover:bg-blue-50/40"
                    >
                      <div className="flex items-center gap-2 text-xs font-semibold text-blue-600">
                        {p.category === "lost-wax" && <Flame className="h-3.5 w-3.5" />}
                        {p.category === "sewing-parts" && <Cog className="h-3.5 w-3.5" />}
                        {p.category === "molds" && <Cpu className="h-3.5 w-3.5" />}
                        <span>{t(p.categoryLabel)}</span>
                      </div>
                      <div className="mt-1 line-clamp-1 text-sm font-semibold text-slate-900 group-hover:text-blue-700">
                        {t(p.name)}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500">
                        {p.sku} · {p.keySpecs.tolerance}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="col-span-5 border-l border-slate-100 pl-6">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                    {t(dictionary.nav.megaSolutionsTitle)}
                  </span>
                  <Link
                    href="/solutions"
                    className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700"
                  >
                    {t(dictionary.nav.viewAllSolutions)} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
                <div className="space-y-2.5">
                  {solutions.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/solutions/${s.slug}`}
                      className="block rounded-xl p-2.5 transition hover:bg-slate-50"
                    >
                      <div className="text-sm font-semibold text-slate-900">{t(s.title)}</div>
                      <div className="mt-0.5 line-clamp-1 text-xs text-slate-500">{t(s.subtitle)}</div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
            <div className="flex flex-col space-y-1">
              {navLinks.map((item) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMenus}
                    className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                      active ? "bg-blue-50 text-blue-700" : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {t(item.label)}
                  </Link>
                );
              })}
              <Link
                href="/contact"
                onClick={closeMenus}
                className="mt-2 inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white"
              >
                {t(dictionary.nav.requestQuote)}
              </Link>
            </div>
          </div>
        )}
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
