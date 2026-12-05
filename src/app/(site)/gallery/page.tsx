import type { Metadata } from "next";
import GalleryGrid from "@/components/GalleryGrid";
import SectionHeading from "@/components/SectionHeading";
import { getGallery } from "@/lib/data";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos of Ramesht Bhawan, Ayodhya: exterior, entrance, rooms and nearby places.",
};

export default async function GalleryPage() {
  const { items } = await getGallery();
  return (
    <section className="container-px mx-auto max-w-6xl py-14 md:py-20">
      <SectionHeading eyebrow="Gallery" title="A look inside Ramesht Bhawan" />
      <div className="mt-10">
        <GalleryGrid items={items} />
      </div>
    </section>
  );
}
