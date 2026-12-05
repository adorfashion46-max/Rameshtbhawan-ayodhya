import type { Metadata } from "next";
import RoomCard from "@/components/RoomCard";
import SectionHeading from "@/components/SectionHeading";
import { getRooms } from "@/lib/data";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Rooms",
  description: "Deluxe, Super Deluxe and Family rooms at Ramesht Bhawan, Ayodhya. AC & Non-AC rooms available.",
};

export default async function RoomsPage() {
  const { rooms } = await getRooms();
  return (
    <section className="container-px mx-auto max-w-6xl py-14 md:py-20">
      <SectionHeading eyebrow="Rooms" title="Choose your room" intro="Every room is cleaned daily and supported by our 24x7 front desk. Contact us for current rates." />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rooms.map((r) => <RoomCard key={r.id} room={r} />)}
      </div>
    </section>
  );
}
