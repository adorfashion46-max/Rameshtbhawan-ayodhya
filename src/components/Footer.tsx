import Link from "next/link";
import Logo from "./Logo";
import type { Contact } from "@/lib/contact";

export default function Footer({ contact }: { contact: Contact }) {
  return (
    <footer className="bg-maroon-deep text-ivory">
      <div className="container-px mx-auto grid max-w-6xl gap-10 py-14 md:grid-cols-3">
        <div>
          <Logo className="h-14" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/75">
            {contact.description || "A comfortable stay in Ayodhya for pilgrims, families and travellers."}
          </p>
        </div>

        <div>
          <h3 className="eyebrow text-gold-soft">Explore</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {[["/", "Home"], ["/rooms", "Rooms"], ["/gallery", "Gallery"], ["/booking", "Booking Enquiry"], ["/contact", "Contact"]].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="text-ivory/80 hover:text-gold-soft">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="eyebrow text-gold-soft">Reach us</h3>
          <address className="mt-4 space-y-2 text-sm not-italic text-ivory/80">
            <p>{contact.address}</p>
            {contact.telHref && <p><a href={contact.telHref} className="hover:text-gold-soft">{contact.phone}</a></p>}
            {contact.mailHref && <p><a href={contact.mailHref} className="hover:text-gold-soft">{contact.email}</a></p>}
            <p><a href={contact.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-gold-soft underline underline-offset-4">Get directions</a></p>
          </address>
        </div>
      </div>
      <div className="border-t border-ivory/10 py-5 text-center text-xs text-ivory/60">
        © {new Date().getFullYear()} {contact.name}, Ayodhya. All rights reserved.
      </div>
    </footer>
  );
}
