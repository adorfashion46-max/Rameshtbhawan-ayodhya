"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

// Shows the photo when we have one; otherwise (or if the URL breaks)
// shows a calm on-brand placeholder instead of a broken image.
export default function ImageFallback({
  src,
  alt,
  className,
  label,
}: {
  src?: string | null;
  alt: string;
  className?: string;
  label?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-stone to-ivory-dim text-maroon-soft/70",
          className,
        )}
      >
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <path d="M8 34V19a12 12 0 0 1 24 0v15M4 34h32M14 34V21a6 6 0 0 1 12 0v13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        {label && <span className="eyebrow">{label}</span>}
      </div>
    );
  }

  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={className} />;
}
