import type { HotelSettings } from "./types";
import { hotelConfig, getGoogleMapsUrl } from "./hotel-config";

// Resolves contact details from the admin-editable hotel settings
// (Supabase), falling back to hotel-config.ts / env vars.
export function resolveContact(settings: HotelSettings) {
  const phone = (settings.phone || hotelConfig.phone || "").trim();
  const whatsapp = (settings.whatsapp || hotelConfig.whatsapp || "").trim();
  const email = (settings.email || hotelConfig.email || "").trim();
  const mapsUrl = settings.google_maps_url?.trim() || getGoogleMapsUrl();
  const address = settings.address || hotelConfig.address;

  const telHref = phone ? `tel:${phone.replace(/[^\d+]/g, "")}` : null;

  const waHref = (message?: string): string | null => {
    const digits = whatsapp.replace(/[^\d]/g, "");
    if (!digits) return null;
    const text = encodeURIComponent(
      message ?? `Hello ${settings.hotel_name || hotelConfig.name}, I would like to enquire about room availability.`,
    );
    return `https://wa.me/${digits}?text=${text}`;
  };

  return {
    name: settings.hotel_name || hotelConfig.name,
    phone,
    email,
    address,
    mapsUrl,
    telHref,
    mailHref: email ? `mailto:${email}` : null,
    waHref,
    description: settings.description || "",
    checkIn: settings.check_in_time || null,
    checkOut: settings.check_out_time || null,
  };
}

export type Contact = ReturnType<typeof resolveContact>;
