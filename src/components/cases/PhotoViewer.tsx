"use client";
import { useRef, useState } from "react";
import { Minus, Plus, RotateCcw, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
export function PhotoViewer({src, alt, className = "aspect-[16/9]"}: {src: string; alt: string; className?: string}) {
 const dialog = useRef<HTMLDialogElement>(null);
 const [zoom, setZoom] = useState(1);
 const {locale} = useLanguage(); const zh = locale === "zh";
 return <>
  <button type="button" onClick={() => {setZoom(1); dialog.current?.showModal();}} className={`block w-full overflow-hidden cursor-zoom-in bg-slate-100 ${className}`} aria-label={`${zh ? "查看全图" : "View full image"}: ${alt}`}>
   <img src={src} alt={alt} loading="lazy" className="block h-full w-full object-cover" />
  </button>
  <dialog ref={dialog} onClose={() => setZoom(1)} onClick={e => {if(e.target === e.currentTarget) dialog.current?.close();}} className="fixed inset-0 m-auto h-[94dvh] max-h-none w-[96vw] max-w-none overflow-hidden rounded-xl bg-slate-950 p-0 text-white backdrop:bg-black/80">
   <div className="flex h-full flex-col">
    <div className="flex shrink-0 items-center justify-between gap-3 bg-slate-900 px-4 py-3">
     <span className="truncate text-sm">{alt}</span>
     <div className="flex items-center gap-2">
      <button type="button" aria-label={zh ? "缩小" : "Zoom out"} disabled={zoom <= 1} onClick={() => setZoom(z => Math.max(1,z-.5))} className="rounded p-2 hover:bg-slate-700 disabled:opacity-40"><Minus size={18}/></button>
      <span className="text-xs tabular-nums">{Math.round(zoom*100)}%</span>
      <button type="button" aria-label={zh ? "放大" : "Zoom in"} disabled={zoom >= 4} onClick={() => setZoom(z => Math.min(4,z+.5))} className="rounded p-2 hover:bg-slate-700 disabled:opacity-40"><Plus size={18}/></button>
      <button type="button" aria-label={zh ? "重置" : "Reset"} onClick={() => setZoom(1)} className="rounded p-2 hover:bg-slate-700"><RotateCcw size={18}/></button>
      <button type="button" aria-label={zh ? "关闭" : "Close"} onClick={() => dialog.current?.close()} className="rounded p-2 hover:bg-slate-700"><X size={20}/></button>
     </div>
    </div>
    <div className="min-h-0 flex-1 overflow-auto p-2"><div className="flex min-h-full items-center justify-center" style={{width: `${zoom*100}%`}}><img src={src} alt={alt} className="block h-auto max-w-full object-contain" style={{maxHeight: zoom === 1 ? '80dvh' : 'none', width: '100%'}} /></div></div>
   </div>
  </dialog>
 </>;
}
