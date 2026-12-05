import Link from "next/link";

// The logo is the hotel's own signboard (public/images/logo.webp).
export default function Logo({ className = "h-12" }: { className?: string }) {
  return (
    <Link href="/" aria-label="Ramesht Bhawan - Home" className="inline-block shrink-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/logo.webp" alt="Ramesht Bhawan" className={`${className} w-auto rounded-md`} />
    </Link>
  );
}
