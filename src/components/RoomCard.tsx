import Link from "next/link";
import ImageFallback from "./ImageFallback";
import type { Room } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

export default function RoomCard({ room }: { room: Room }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-md bg-white shadow-card">
      <Link href={`/rooms/${room.slug}`} className="block overflow-hidden">
        <ImageFallback
          src={room.featured_image}
          alt={`${room.name} at Ramesht Bhawan`}
          label="Photo coming soon"
          className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-2xl text-maroon-deep">{room.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal-soft">{room.short_description}</p>
        <p className="mt-4 text-xs text-charcoal-soft">
          Up to {room.max_guests} guests · {room.bed_type}
        </p>
        <div className="mt-5 flex items-center justify-between border-t border-stone pt-4">
          <span className="font-display text-maroon">{formatPrice(room.price)}</span>
          <Link href={`/rooms/${room.slug}`} className="eyebrow text-gold hover:text-maroon">
            View room →
          </Link>
        </div>
      </div>
    </article>
  );
}
