import type { Metadata, Viewport } from "next";
import "./globals.css";
import { hotelConfig } from "@/lib/hotel-config";

export const metadata: Metadata = {
  metadataBase: new URL(hotelConfig.siteUrl),
  title: {
    default: `${hotelConfig.name} - Hotel in ${hotelConfig.city}`,
    template: `%s | ${hotelConfig.name}, ${hotelConfig.city}`,
  },
  description: `${hotelConfig.name}: comfortable AC & Non-AC rooms in ${hotelConfig.city}, ${hotelConfig.state}. Ideal for pilgrims, families and travellers. Send a booking enquiry today.`,
  openGraph: {
    type: "website",
    siteName: hotelConfig.name,
    locale: "en_IN",
    images: ["/images/ramesht-bhawan-front.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#5c1420",
};

// Root layout: <html>/<body> only. The public navbar, footer and floating
// WhatsApp/Call buttons live in src/app/(site)/layout.tsx, so the /admin
// panel stays separate.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
