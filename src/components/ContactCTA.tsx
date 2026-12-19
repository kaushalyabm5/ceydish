"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CalendarCheck, MessageCircle, Send, X } from "lucide-react";

const WHATSAPP_NUMBER = "94771234567"; // Replace with hotel WhatsApp number

export default function ContactCTA() {
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [suite, setSuite] = useState("Courtyard Suite");
  const [notes, setNotes] = useState("");

  // Lock background scroll & close on Escape
  useEffect(() => {
    if (!modalOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [modalOpen]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const message = [
      "Hello Ceydish, I would like to make a booking inquiry.",
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Check-in: ${checkIn}`,
      `Check-out: ${checkOut}`,
      `Guests: ${guests}`,
      `Suite Preference: ${suite}`,
      notes.trim() ? `Special Requests: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setModalOpen(false);
  };

  return (
    <>
      <section
        id="booking"
        className="w-full relative z-10 bg-white px-6 py-28 text-neutral-900 transition-colors duration-300 sm:px-10 sm:py-36 lg:px-16 dark:bg-neutral-950 dark:text-neutral-100"
      >
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <span className="text-xs font-normal tracking-[0.22em] text-neutral-500 uppercase dark:text-neutral-400">
            Reservations
          </span>

          <h2 className="mt-4 text-3xl leading-[1.12] font-light tracking-tight text-neutral-900 sm:text-5xl dark:text-white">
            Reserve your unhurried escape.
          </h2>

          <p className="mt-5 max-w-md text-xs leading-relaxed font-extralight tracking-wide text-neutral-600 sm:text-sm dark:text-neutral-400">
            Share your preferred dates and our team will reply directly on
            WhatsApp to tailor your stay at Ceydish.
          </p>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="mt-9 inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#26362b] px-8 py-3.5 text-sm font-medium text-white shadow-sm transition hover:bg-[#1d2a21] dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
          >
            <CalendarCheck className="h-4 w-4" />
            Book Now
          </button>
        </div>
      </section>

      {/* Blurred Background Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          onClick={() => setModalOpen(false)}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/55 p-4 backdrop-blur-md sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-neutral-200/80 bg-[#f9f7f2] p-6 text-neutral-900 shadow-2xl sm:p-8 dark:border-white/10 dark:bg-neutral-950 dark:text-neutral-100"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-normal tracking-[0.2em] text-neutral-500 uppercase dark:text-neutral-400">
                  Ceydish Reservations
                </p>
                <h3
                  id="booking-modal-title"
                  className="mt-1.5 text-2xl font-light tracking-tight text-neutral-900 dark:text-white"
                >
                  Plan your stay
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close booking form"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-neutral-300 text-neutral-700 transition hover:bg-neutral-200/70 dark:border-white/15 dark:text-neutral-300 dark:hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="mb-1.5 block text-xs font-light tracking-wide text-neutral-600 dark:text-neutral-400"
                  >
                    Full Name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-neutral-300/80 bg-white px-4 py-2.5 text-sm font-light text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-[#26362b] dark:border-white/15 dark:bg-neutral-900 dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-white/50"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="mb-1.5 block text-xs font-light tracking-wide text-neutral-600 dark:text-neutral-400"
                  >
                    Phone / WhatsApp
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+94 77 123 4567"
                    className="w-full rounded-xl border border-neutral-300/80 bg-white px-4 py-2.5 text-sm font-light text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-[#26362b] dark:border-white/15 dark:bg-neutral-900 dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-white/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-checkin"
                    className="mb-1.5 block text-xs font-light tracking-wide text-neutral-600 dark:text-neutral-400"
                  >
                    Check-in
                  </label>
                  <input
                    id="booking-checkin"
                    type="date"
                    required
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full rounded-xl border border-neutral-300/80 bg-white px-4 py-2.5 text-sm font-light text-neutral-900 outline-none transition focus:border-[#26362b] dark:border-white/15 dark:bg-neutral-900 dark:text-white dark:focus:border-white/50"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-checkout"
                    className="mb-1.5 block text-xs font-light tracking-wide text-neutral-600 dark:text-neutral-400"
                  >
                    Check-out
                  </label>
                  <input
                    id="booking-checkout"
                    type="date"
                    required
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full rounded-xl border border-neutral-300/80 bg-white px-4 py-2.5 text-sm font-light text-neutral-900 outline-none transition focus:border-[#26362b] dark:border-white/15 dark:bg-neutral-900 dark:text-white dark:focus:border-white/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-guests"
                    className="mb-1.5 block text-xs font-light tracking-wide text-neutral-600 dark:text-neutral-400"
                  >
                    Guests
                  </label>
                  <select
                    id="booking-guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full rounded-xl border border-neutral-300/80 bg-white px-4 py-2.5 text-sm font-light text-neutral-900 outline-none transition focus:border-[#26362b] dark:border-white/15 dark:bg-neutral-900 dark:text-white dark:focus:border-white/50"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5+">5+ Guests</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-suite"
                    className="mb-1.5 block text-xs font-light tracking-wide text-neutral-600 dark:text-neutral-400"
                  >
                    Suite Preference
                  </label>
                  <select
                    id="booking-suite"
                    value={suite}
                    onChange={(e) => setSuite(e.target.value)}
                    className="w-full rounded-xl border border-neutral-300/80 bg-white px-4 py-2.5 text-sm font-light text-neutral-900 outline-none transition focus:border-[#26362b] dark:border-white/15 dark:bg-neutral-900 dark:text-white dark:focus:border-white/50"
                  >
                    <option value="Courtyard Suite">Courtyard Suite</option>
                    <option value="Garden Pavilion">Garden Pavilion</option>
                    <option value="Horizon Suite">Horizon Suite</option>
                    <option value="Sanctuary Villa">Sanctuary Villa</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="mb-1.5 block text-xs font-light tracking-wide text-neutral-600 dark:text-neutral-400"
                >
                  Special Requests (Optional)
                </label>
                <textarea
                  id="booking-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Airport transfer, dietary needs, celebrations..."
                  className="w-full resize-none rounded-xl border border-neutral-300/80 bg-white px-4 py-2.5 text-sm font-light text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-[#26362b] dark:border-white/15 dark:bg-neutral-900 dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-white/50"
                />
              </div>

              <button
                type="submit"
                className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#26362b] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-[#1d2a21] dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
              >
                <Send className="h-4 w-4" />
                Send via WhatsApp
              </button>

              <p className="flex items-center justify-center gap-1.5 pt-1 text-[11px] font-extralight text-neutral-500 dark:text-neutral-400">
                <MessageCircle className="h-3.5 w-3.5" />
                Opens WhatsApp with your details pre-filled
              </p>
            </form>
          </div>
        </div>
      )}
    </>
  );
}