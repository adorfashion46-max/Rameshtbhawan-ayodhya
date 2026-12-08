import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import { getHotelSettings } from "@/lib/data";
import { resolveContact } from "@/lib/contact";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Contact",
  description: "Address, phone and directions for Ramesht Bhawan, Luvkush Nagar, Ramghat, Near Shyama Sadan Ashram, Ayodhya.",
};

export default async function ContactPage() {
  const c = resolveContact(await getHotelSettings());
  const wa = c.waHref();
  const embed = `https://www.google.com/maps?q=${encodeURIComponent(c.address)}&output=embed`;

  return (
    <section className="container-px mx-auto max-w-6xl py-14 md:py-20">
      <SectionHeading eyebrow="Contact" title="We would love to host you" />
      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="rounded-md bg-white p-6 shadow-card">
            <h3 className="eyebrow text-gold">Address</h3>
            <p className="mt-2 text-charcoal">{c.address}</p>
            <a href={c.mapsUrl} target="_blank" rel="noopener noreferrer" className="eyebrow mt-3 inline-block text-maroon underline underline-offset-4">Get directions</a>
          </div>

          {(c.telHref || wa || c.mailHref) && (
            <div className="rounded-md bg-white p-6 shadow-card">
              <h3 className="eyebrow text-gold">Talk to us</h3>
              <ul className="mt-3 space-y-2 text-charcoal">
                {c.telHref && <li>Phone: <a href={c.telHref} className="text-maroon underline underline-offset-4">{c.phone}</a></li>}
                {wa && <li>WhatsApp: <a href={wa} target="_blank" rel="noopener noreferrer" className="text-maroon underline underline-offset-4">Chat now</a></li>}
                {c.mailHref && <li>Email: <a href={c.mailHref} className="text-maroon underline underline-offset-4">{c.email}</a></li>}
              </ul>
            </div>
          )}

          {(c.checkIn || c.checkOut) && (
            <div className="rounded-md bg-white p-6 shadow-card">
              <h3 className="eyebrow text-gold">Timings</h3>
              <p className="mt-2 text-charcoal">
                {c.checkIn && <>Check-in: {c.checkIn}<br /></>}
                {c.checkOut && <>Check-out: {c.checkOut}</>}
              </p>
            </div>
          )}

          <Link href="/booking" className="eyebrow inline-block rounded-sm bg-maroon px-6 py-4 text-ivory hover:bg-maroon-deep">Send booking enquiry</Link>
        </div>

        <div className="overflow-hidden rounded-md border border-stone shadow-card">
          <iframe title="Map showing Ramesht Bhawan, Ayodhya" src={embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[420px] w-full border-0 lg:h-full lg:min-h-[420px]" />
        </div>
      </div>
    </section>
  );
}
