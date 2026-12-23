"use client";
import { useLanguage } from "@/context/LanguageContext";
export function AboutClient() {
  const { locale } = useLanguage();
  const zh = locale === "zh";
  return <div className="bg-slate-50 pb-16">
    <section className="bg-[#0B1220] py-14 text-white"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold tracking-wider text-cyan-400">ABOUT US</p>
      <h1 className="mt-3 text-3xl font-bold">{zh ? "深圳市卓泰五金制品有限公司" : "Shenzhen Zhuotai Hardware Products Co., Ltd."}</h1>
      <p className="mt-3 text-slate-300">{zh ? "精密铸造模具 · 五金机械零件 · 夹治具" : "Precision casting molds · Hardware components · Jigs and fixtures"}</p>
    </div></section>
    <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
      <h2 className="text-2xl font-bold">{zh ? "公司简介" : "Company profile"}</h2>
      <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-700 sm:text-base">{zh ? "深圳市卓泰五金制品有限公司成立于2011年，位于深圳市横岗街道安良社区，主要从事精密铸造模具、脱蜡模具、五金机械零件及夹治具的开发与制造。产品应用于针车、锁具、气动与电动工具、汽车、自行车、阀类及不锈钢配件等领域。公司重视模具开发、缩水计算与产品质量，欢迎来图来样洽谈。" : "Founded in 2011 in Shenzhen, Zhuotai manufactures precision casting and wax dies, hardware components, jigs and fixtures. Applications include sewing machines, locks, pneumatic and power tools, automotive and bicycle parts, valves, and stainless components. Contact us to discuss drawings and samples."}</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">{[[zh ? "2011年" : "2011", zh ? "成立时间" : "Established"], [zh ? "深圳" : "Shenzhen", zh ? "所在城市" : "Location"], [zh ? "脱蜡模具" : "Wax dies", zh ? "主要业务之一" : "Core business"]].map(([v,l]) => <div key={l} className="rounded-2xl border bg-white p-5"><div className="text-xl font-bold text-blue-600">{v}</div><div className="mt-1 text-sm text-slate-600">{l}</div></div>)}</div>
    </section>
  </div>;
}
