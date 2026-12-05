"use client";

import { useEffect, useState } from "react";
import ImageFallback from "./ImageFallback";
import type { GalleryItem } from "@/lib/types";
import { cn } from "@/lib/utils";

export default function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const categories = ["All", ...Array.from(new Set(items.map((i) => i.category)))];
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState<GalleryItem | null>(null);
  const shown = cat === "All" ? items : items.filter((i) => i.category === cat);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Gallery categories">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            aria-pressed={cat === c}
            className={cn(
              "eyebrow rounded-full border px-4 py-2 transition-colors",
              cat === c ? "border-maroon bg-maroon text-ivory" : "border-stone bg-white text-charcoal-soft hover:border-gold",
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((item) => (
          <li key={item.id} className="overflow-hidden rounded-md bg-white shadow-card">
            <button
              type="button"
              onClick={() => item.image_url && setOpen(item)}
              disabled={!item.image_url}
              className="block w-full text-left disabled:cursor-default"
              aria-label={item.image_url ? `Enlarge: ${item.title}` : item.title}
            >
              <ImageFallback src={item.image_url} alt={item.alt_text || item.title} label="Photo coming soon" className="aspect-[4/3] w-full object-cover" />
              <div className="flex items-center justify-between px-4 py-3">
                <span className="font-display text-maroon-deep">{item.title}</span>
                <span className="eyebrow text-gold">{item.category}</span>
              </div>
            </button>
          </li>
        ))}
      </ul>

      {open && (
        <div role="dialog" aria-modal="true" aria-label={open.title} onClick={() => setOpen(null)} className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4">
          <button type="button" aria-label="Close" onClick={() => setOpen(null)} className="absolute right-4 top-4 rounded-full bg-white/10 p-3 text-white hover:bg-white/20">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 5l14 14M19 5L5 19" /></svg>
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={open.image_url} alt={open.alt_text || open.title} onClick={(e) => e.stopPropagation()} className="max-h-[88vh] max-w-full rounded-md object-contain" />
        </div>
      )}
    </>
  );
}
