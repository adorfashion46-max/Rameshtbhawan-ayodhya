import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import { getHotelSettings } from "@/lib/data";
import { resolveContact } from "@/lib/contact";

// Admin edits (settings, rooms, gallery) show up within a minute.
export const revalidate = 60;

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const contact = resolveContact(await getHotelSettings());

  return (
    <>
      <Header telHref={contact.telHref} />
      <main>{children}</main>
      <Footer contact={contact} />
      <FloatingContact waHref={contact.waHref()} telHref={contact.telHref} />
    </>
  );
}
