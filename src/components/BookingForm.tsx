"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "done" | "error";

const inputCls =
  "mt-1 w-full rounded-sm border border-stone bg-white px-3 py-3 text-charcoal placeholder:text-charcoal-soft/50";

// Posts to /api/booking-inquiry (src/app/api/booking-inquiry/route.ts),
// which saves the enquiry in Supabase -> visible in /admin/bookings.
export default function BookingForm({
  roomNames,
  defaultRoom = "",
  waHref,
}: {
  roomNames: string[];
  defaultRoom?: string;
  waHref?: string | null;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const today = new Date().toISOString().slice(0, 10);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    setStatus("sending");
    setError("");

    try {
      const res = await fetch("/api/booking-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guest_name: f.get("guest_name"),
          phone: f.get("phone"),
          email: f.get("email"),
          check_in: f.get("check_in"),
          check_out: f.get("check_out"),
          guests: Number(f.get("guests")),
          rooms_requested: Number(f.get("rooms_requested")),
          room_type: f.get("room_type"),
          special_request: f.get("special_request"),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("done");
    } catch {
      setError("Network problem. Please check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="rounded-md border border-gold-soft bg-white p-8 text-center shadow-card">
        <h3 className="text-2xl text-maroon-deep">Thank you - enquiry received</h3>
        <p className="mt-3 text-charcoal-soft">
          Our team will contact you shortly to confirm availability. This is an enquiry, not a confirmed booking.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {waHref && (
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="eyebrow rounded-sm bg-[#25D366] px-5 py-3 text-white">
              Chat on WhatsApp
            </a>
          )}
          <button type="button" onClick={() => setStatus("idle")} className="eyebrow rounded-sm border border-maroon px-5 py-3 text-maroon">
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-md bg-white p-6 shadow-card md:p-8" noValidate={false}>
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block text-sm">
          <span className="eyebrow text-charcoal-soft">Full name *</span>
          <input name="guest_name" required autoComplete="name" className={inputCls} />
        </label>
        <label className="block text-sm">
          <span className="eyebrow text-charcoal-soft">Phone *</span>
          <input name="phone" type="tel" required inputMode="tel" autoComplete="tel" placeholder="+91 98XXXXXXXX" className={inputCls} />
        </label>
        <label className="block text-sm md:col-span-2">
          <span className="eyebrow text-charcoal-soft">Email (optional)</span>
          <input name="email" type="email" autoComplete="email" className={inputCls} />
        </label>
        <label className="block text-sm">
          <span className="eyebrow text-charcoal-soft">Check-in *</span>
          <input name="check_in" type="date" required min={today} className={inputCls} />
        </label>
        <label className="block text-sm">
          <span className="eyebrow text-charcoal-soft">Check-out *</span>
          <input name="check_out" type="date" required min={today} className={inputCls} />
        </label>
        <label className="block text-sm">
          <span className="eyebrow text-charcoal-soft">Guests</span>
          <input name="guests" type="number" min={1} max={20} defaultValue={2} className={inputCls} />
        </label>
        <label className="block text-sm">
          <span className="eyebrow text-charcoal-soft">Rooms</span>
          <input name="rooms_requested" type="number" min={1} max={10} defaultValue={1} className={inputCls} />
        </label>
        <label className="block text-sm md:col-span-2">
          <span className="eyebrow text-charcoal-soft">Room type</span>
          <select name="room_type" defaultValue={defaultRoom} className={inputCls}>
            <option value="">No preference</option>
            {roomNames.map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm md:col-span-2">
          <span className="eyebrow text-charcoal-soft">Special request</span>
          <textarea name="special_request" rows={3} maxLength={1000} className={inputCls} />
        </label>
      </div>

      {status === "error" && (
        <p role="alert" className="mt-4 text-sm text-[#b3261e]">{error}</p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="eyebrow mt-6 w-full rounded-sm bg-maroon px-6 py-4 text-ivory shadow-soft transition-colors hover:bg-maroon-deep disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Send enquiry"}
      </button>
      <p className="mt-3 text-center text-xs text-charcoal-soft">No payment is taken online. The hotel confirms availability with you directly.</p>
    </form>
  );
}
