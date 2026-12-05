import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BookingForm from "@/components/BookingForm";
import ImageFallback from "@/components/ImageFallback";
import { getHotelSettings, getRoomBySlug, getRooms } from "@/lib/data";
import { resolveContact } from "@/lib/contact";
import { formatPrice } from "@/lib/utils";

export const revalidate = 60;
export const dynamicParams = true;

export async function generateStaticParams() {
  const { rooms } = await getRooms();
  return rooms.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { room } = await getRoomBySlug(slug);
  if (!room) return { title: "Room not found" };
  return { title: room.name, description: room.short_description };
}

export default async function RoomPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [{ room }, { rooms }, settings] = await Promise.all([getRoomBySlug(slug), getRooms(), getHotelSettings()]);
  if (!room) notFound();
  const contact = resolveContact(settings);

  return (
    <div className="container-px mx-auto max-w-6xl py-10 md:py-14">
      <Link href="/rooms" className="eyebrow text-gold hover:text-maroon">← All rooms</Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <ImageFallback src={room.featured_image} alt={`${room.name} at Ramesht Bhawan`} label="Photo coming soon" className="aspect-[4/3] w-full rounded-md object-cover shadow-card" />
          <h1 className="mt-8 text-4xl text-maroon-deep">{room.name}</h1>
          <p className="mt-2 font-display text-xl text-gold">{formatPrice(room.price)}</p>
          <p className="mt-5 leading-relaxed text-charcoal-soft">{room.description}</p>

          <dl className="mt-8 grid grid-cols-2 gap-4 text-sm">
            <div className="rounded-md bg-white p-4 shadow-card"><dt className="eyebrow text-gold">Guests</dt><dd className="mt-1 text-charcoal">Up to {room.max_guests}</dd></div>
            <div className="rounded-md bg-white p-4 shadow-card"><dt className="eyebrow text-gold">Bed</dt><dd className="mt-1 text-charcoal">{room.bed_type}</dd></div>
          </dl>

          {room.amenities.length > 0 && (
            <>
              <h2 className="mt-10 text-2xl text-maroon-deep">Amenities</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {room.amenities.map((a) => (
                  <li key={a} className="rounded-full border border-stone bg-white px-4 py-2 text-sm text-charcoal-soft">{a}</li>
                ))}
              </ul>
            </>
          )}
        </div>

        <aside className="lg:col-span-2">
          <div className="lg:sticky lg:top-24">
            <h2 className="mb-4 text-2xl text-maroon-deep">Enquire about this room</h2>
            <BookingForm roomNames={rooms.map((r) => r.name)} defaultRoom={room.name} waHref={contact.waHref(`Hello ${contact.name}, I would like to enquire about the ${room.name}.`)} />
          </div>
        </aside>
      </div>
    </div>
  );
}
