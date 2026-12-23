"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export function ProcessArchitectureSvg() {
  const { locale } = useLanguage();
  const isZh = locale === "zh";

  const nodes = [
    {
      step: "01",
      title: isZh ? "DFM 与缩水仿真" : "DFM & Shrinkage",
      sub: isZh ? "3D 差分化补偿" : "3D Compensation",
    },
    {
      step: "02",
      title: isZh ? "压蜡模 / 精密模" : "Wax / Precision Die",
      sub: isZh ? "五轴 + EDM ±0.003" : "5-Axis ±0.003mm",
    },
    {
      step: "03",
      title: isZh ? "硅溶胶制壳脱蜡" : "Shell & Dewaxing",
      sub: isZh ? "6-7 层恒温制壳" : "6-7 Silica-Sol Coats",
    },
    {
      step: "04",
      title: isZh ? "真空熔炼 & CNC" : "Melt & 5-Axis CNC",
      sub: isZh ? "光谱校验 + 精磨" : "OES + Finish Grind",
    },
    {
      step: "05",
      title: isZh ? "热处理 & CMM" : "Heat Treat & CMM",
      sub: isZh ? "HRC62 / 三坐标全检" : "HRC62 / Full CMM",
    },
  ];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="grid gap-4 md:grid-cols-5">
        {nodes.map((node, idx) => (
          <div key={node.step} className="relative flex flex-col justify-between rounded-xl border border-slate-100 bg-slate-50/70 p-4">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-blue-600">STEP {node.step}</span>
                {idx < nodes.length - 1 && (
                  <span className="hidden text-slate-300 md:inline">→</span>
                )}
              </div>
              <div className="mt-2 text-sm font-bold text-slate-900">{node.title}</div>
              <div className="mt-1 text-xs text-slate-500">{node.sub}</div>
            </div>
            <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-500"
                style={{ width: `${(idx + 1) * 20}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
