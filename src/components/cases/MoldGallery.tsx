"use client";
import { PhotoViewer } from "@/components/cases/PhotoViewer";
import { useLanguage } from "@/context/LanguageContext";
const captions = [
 ["多件排列的模具与成形样件", "Mold with multiple formed samples"],
 ["并列型腔与气动机构", "Parallel cavities and pneumatic mechanism"],
 ["多方向机构模具", "Mold with mechanisms on multiple sides"],
 ["长条结构件与模具展示", "Elongated component tooling"],
 ["双型腔轮廓模具", "Two-cavity profile mold"],
 ["带斜向机构的模具", "Mold with angled mechanisms"],
 ["多位置型腔模具", "Multi-position cavity mold"],
];
export function MoldGallery() {
 const { locale } = useLanguage(); const zh = locale === "zh";
 return <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
  <h2 className="text-2xl font-bold text-slate-950">{zh ? "模具实拍展示" : "Tooling Photo Gallery"}</h2>
  <p className="mt-2 text-sm text-slate-600">{zh ? "卓泰提供的模具与样件实拍，具体规格请联系确认。" : "Tooling and sample photos provided by Zhuotai. Contact us for specifications."}</p>
  <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{captions.map((c,i) => <figure key={c[0]} className="overflow-hidden rounded-2xl border border-slate-200 bg-white"><PhotoViewer className="aspect-[4/3]" src={`/images/molds/mold-${i+1}.jpg`} alt={c[zh?0:1]} /><figcaption className="p-4 text-sm font-semibold text-slate-800">{c[zh?0:1]}</figcaption></figure>)}</div>
 </section>;
}
