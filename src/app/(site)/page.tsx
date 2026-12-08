import Link from "next/link";
import ImageFallback from "@/components/ImageFallback";
import RoomCard from "@/components/RoomCard";
import SectionHeading from "@/components/SectionHeading";
import { getRooms, getTestimonials, getHotelSettings, getGallery } from "@/lib/data";
import { demoAmenities, ayodhyaAttractions } from "@/lib/demo-data";
import { resolveContact } from "@/lib/contact";

export const revalidate = 60;

export default async function HomePage() {
  const [{ rooms }, testimonials, settings, { items: gallery }] = await Promise.all([getRooms(), getTestimonials(), getHotelSettings(), getGallery()]);
  // Hero photo = the first photo in the admin Gallery (lowest "Sort order").
  const heroImage = gallery.find((g) => g.image_url)?.image_url || "/images/ramesht-bhawan-front.webp";
  const contact = resolveContact(settings);
  const wa = contact.waHref();

  return (
    <>
      {/* Hero */}
      <section className="bg-maroon-deep text-ivory">
        <div className="container-px mx-auto grid max-w-6xl items-center gap-10 py-14 md:grid-cols-2 md:py-20">
          <div>
            <p className="eyebrow text-gold-soft">Ayodhya, Uttar Pradesh</p>
            <h1 className="mt-4 text-4xl leading-tight md:text-6xl">A peaceful stay, close to everything Ayodhya.</h1>
            <p className="mt-5 max-w-lg leading-relaxed text-ivory/80">
              {contact.description || "Comfortable AC & Non-AC rooms for pilgrims, families, couples and business travellers."}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/booking" className="eyebrow rounded-sm bg-gold px-6 py-4 text-maroon-deep transition-colors hover:bg-gold-soft">Send booking enquiry</Link>
              <Link href="/rooms" className="eyebrow rounded-sm border border-ivory/40 px-6 py-4 transition-colors hover:bg-ivory/10">View rooms</Link>
            </div>
            <p className="mt-6 text-xs text-ivory/60">24x7 front desk · AC & Non-AC rooms available</p>
          </div>
          <div className="arch-top overflow-hidden border-4 border-gold/60 shadow-soft">
            <ImageFallback src={heroImage} alt="Ramesht Bhawan hotel" className="aspect-[4/5] w-full object-cover" />
          </div>
        </div>
      </section>

      {/* Rooms */}
      <section className="container-px mx-auto max-w-6xl py-16 md:py-20">
        <SectionHeading eyebrow="Our rooms" title="Rooms for every kind of traveller" intro="Choose the room that suits your group. Rates are shared directly by the hotel when you enquire." />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {rooms.slice(0, 3).map((r) => <RoomCard key={r.id} room={r} />)}
        </div>
        <div className="mt-8 text-center">
          <Link href="/rooms" className="eyebrow text-gold hover:text-maroon">See all rooms →</Link>
        </div>
      </section>

      {/* Amenities */}
      <section className="bg-ivory-dim py-16 md:py-20">
        <div className="container-px mx-auto max-w-6xl">
          <SectionHeading center eyebrow="Comforts" title="Everything for an easy stay" />
          <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-5">
            {demoAmenities.map((a) => (
              <li key={a} className="rounded-md border border-stone bg-white px-4 py-5 text-center text-sm text-charcoal-soft shadow-card">{a}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Ayodhya */}
      <section className="container-px mx-auto max-w-6xl py-16 md:py-20">
        <SectionHeading eyebrow="Explore Ayodhya" title="Sacred places, nearby" intro="Use us as your base for darshan and sightseeing in the holy city." />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ayodhyaAttractions.map((a) => (
            <li key={a.name} className="rounded-md border-t-4 border-gold bg-white p-6 shadow-card">
              <h3 className="text-xl text-maroon-deep">{a.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">{a.description}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Testimonials (only real ones from admin) */}
      {testimonials.length > 0 && (
        <section className="bg-ivory-dim py-16 md:py-20">
          <div className="container-px mx-auto max-w-6xl">
            <SectionHeading center eyebrow="Guest words" title="What our guests say" />
            <ul className="mt-10 grid gap-5 md:grid-cols-3">
              {testimonials.map((t) => (
                <li key={t.id} className="rounded-md bg-white p-6 shadow-card">
                  <p className="leading-relaxed text-charcoal-soft">“{t.quote}”</p>
                  <p className="mt-4 font-display text-maroon-deep">{t.guest_name}</p>
                  {t.location && <p className="text-xs text-charcoal-soft">{t.location}</p>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-maroon py-14 text-center text-ivory">
        <div className="container-px mx-auto max-w-3xl">
          <h2 className="text-3xl md:text-4xl">Planning a visit to Ayodhya?</h2>
          <p className="mt-3 text-ivory/80">Send an enquiry and we will confirm availability with you directly.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/booking" className="eyebrow rounded-sm bg-gold px-6 py-4 text-maroon-deep">Book enquiry</Link>
            {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="eyebrow rounded-sm border border-ivory/40 px-6 py-4">WhatsApp us</a>}
          </div>
        </div>
      </section>
    </>
  );
}
