import type { Metadata } from "next";
import BookingForm from "@/components/BookingForm";
import SectionHeading from "@/components/SectionHeading";
import { getHotelSettings, getRooms } from "@/lib/data";
import { resolveContact } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Booking Enquiry",
  description: "Send a booking enquiry to Ramesht Bhawan, Ayodhya. We will confirm availability directly.",
};

export default async function BookingPage({ searchParams }: { searchParams: Promise<{ room?: string }> }) {
  const { room } = await searchParams;
  const [{ rooms }, settings] = await Promise.all([getRooms(), getHotelSettings()]);
  const contact = resolveContact(settings);
  const preselect = rooms.find((r) => r.slug === room)?.name ?? "";

  return (
    <section className="container-px mx-auto max-w-3xl py-14 md:py-20">
      <SectionHeading center eyebrow="Booking enquiry" title="Tell us about your stay" intro="Fill in your dates and we will get back to you to confirm availability and rates." />
      <div className="mt-10">
        <BookingForm roomNames={rooms.map((r) => r.name)} defaultRoom={preselect} waHref={contact.waHref()} />
      </div>
    </section>
  );
}
