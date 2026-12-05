"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "./Logo";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/rooms", label: "Rooms" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Header({ telHref }: { telHref: string | null }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b border-stone bg-ivory/95 backdrop-blur">
      <div className="container-px mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "eyebrow py-2 transition-colors hover:text-maroon",
                isActive(l.href) ? "border-b-2 border-gold text-maroon" : "text-charcoal-soft",
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {telHref && (
            <a href={telHref} className="eyebrow rounded-sm px-3 py-2 text-maroon hover:bg-ivory-dim">
              Call
            </a>
          )}
          <Link href="/booking" className="eyebrow rounded-sm bg-maroon px-5 py-3 text-ivory shadow-soft transition-colors hover:bg-maroon-deep">
            Book Now
          </Link>
        </div>

        <button
          type="button"
          className="rounded-sm p-2 text-maroon md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav aria-label="Mobile" className="container-px border-t border-stone bg-ivory pb-5 md:hidden">
          <ul className="flex flex-col">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={cn("block border-b border-stone py-3 font-display text-lg", isActive(l.href) ? "text-maroon" : "text-charcoal-soft")}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/booking" onClick={() => setOpen(false)} className="eyebrow mt-4 block rounded-sm bg-maroon px-5 py-4 text-center text-ivory">
            Book Now
          </Link>
        </nav>
      )}
    </header>
  );
}
