import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-ivory px-6 text-center">
      <p className="eyebrow text-gold">404</p>
      <h1 className="mt-3 text-4xl text-maroon-deep">This page could not be found</h1>
      <p className="mt-3 text-charcoal-soft">The page may have moved. Let us take you back.</p>
      <Link href="/" className="eyebrow mt-8 rounded-sm bg-maroon px-6 py-4 text-ivory">Go to home</Link>
    </main>
  );
}
