"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { CalendarCheck, MessageCircle, Send, X } from "lucide-react";

const WHATSAPP_NUMBER = "94771234567"; // Replace with your cafe's WhatsApp number

export default function ContactCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState("2");
  const [seating, setSeating] = useState("Veranda View");
  const [notes, setNotes] = useState("");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Scroll-scrubbed bottom-to-top masked reveal on the main title only
  const titleY = useTransform(scrollYProgress, [0.05, 0.28], ["115%", "0%"]);
  const titleOpacity = useTransform(scrollYProgress, [0.05, 0.25], [0, 1]);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock background scroll (including Lenis) & close on Escape
  useEffect(() => {
    if (!modalOpen) return;

    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevLenisPrevent = html.dataset.lenisPrevent;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    html.dataset.lenisPrevent = "true";

    const lenis = (
      window as unknown as {
        __lenis?: { stop?: () => void; start?: () => void };
      }
    ).__lenis;
    lenis?.stop?.();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      if (prevLenisPrevent === undefined) {
        delete html.dataset.lenisPrevent;
      } else {
        html.dataset.lenisPrevent = prevLenisPrevent;
      }
      lenis?.start?.();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [modalOpen]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const message = [
      "Hello, I would like to reserve a table at your Ella cafe.",
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Date: ${date}`,
      `Time: ${time}`,
      `Guests: ${guests}`,
      `Seating: ${seating}`,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setModalOpen(false);
  };

  const modal = modalOpen && (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={() => setModalOpen(false)}
      onTouchStart={() => setModalOpen(false)}
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 p-4 backdrop-blur-md sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-3xl border border-neutral-200 bg-white p-6 text-neutral-900 shadow-2xl sm:p-7 dark:border-white/10 dark:bg-black dark:text-neutral-100"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-normal tracking-[0.2em] text-neutral-500 uppercase dark:text-neutral-400">
              Table Reservation
            </p>
            <h3
              id="booking-modal-title"
              className="mt-1 text-2xl font-light tracking-tight text-neutral-900 dark:text-white"
            >
              Reserve your table
            </h3>
          </div>

          <button
            type="button"
            onClick={() => setModalOpen(false)}
            aria-label="Close reservation form"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-neutral-200 text-neutral-700 transition hover:bg-neutral-100 dark:border-white/15 dark:text-neutral-300 dark:hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Compact Form (no scrollbar needed) */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-3.5">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="booking-name"
                className="mb-1 block text-xs font-light text-neutral-600 dark:text-neutral-400"
              >
                Name
              </label>
              <input
                id="booking-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2 text-sm font-light text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-900 dark:border-white/15 dark:bg-neutral-950 dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-white/50"
              />
            </div>

            <div>
              <label
                htmlFor="booking-phone"
                className="mb-1 block text-xs font-light text-neutral-600 dark:text-neutral-400"
              >
                WhatsApp
              </label>
              <input
                id="booking-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+94 77 123 4567"
                className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2 text-sm font-light text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-900 dark:border-white/15 dark:bg-neutral-950 dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-white/50"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div>
              <label
                htmlFor="booking-date"
                className="mb-1 block text-xs font-light text-neutral-600 dark:text-neutral-400"
              >
                Date
              </label>
              <input
                id="booking-date"
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2 text-sm font-light text-neutral-900 outline-none transition focus:border-neutral-900 dark:border-white/15 dark:bg-neutral-950 dark:text-white dark:focus:border-white/50"
              />
            </div>

            <div>
              <label
                htmlFor="booking-time"
                className="mb-1 block text-xs font-light text-neutral-600 dark:text-neutral-400"
              >
                Time
              </label>
              <input
                id="booking-time"
                type="time"
                required
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2 text-sm font-light text-neutral-900 outline-none transition focus:border-neutral-900 dark:border-white/15 dark:bg-neutral-950 dark:text-white dark:focus:border-white/50"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div>
              <label
                htmlFor="booking-guests"
                className="mb-1 block text-xs font-light text-neutral-600 dark:text-neutral-400"
              >
                Guests
              </label>
              <select
                id="booking-guests"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2 text-sm font-light text-neutral-900 outline-none transition focus:border-neutral-900 dark:border-white/15 dark:bg-neutral-950 dark:text-white dark:focus:border-white/50"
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
                htmlFor="booking-seating"
                className="mb-1 block text-xs font-light text-neutral-600 dark:text-neutral-400"
              >
                Seating
              </label>
              <select
                id="booking-seating"
                value={seating}
                onChange={(e) => setSeating(e.target.value)}
                className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2 text-sm font-light text-neutral-900 outline-none transition focus:border-neutral-900 dark:border-white/15 dark:bg-neutral-950 dark:text-white dark:focus:border-white/50"
              >
                <option value="Veranda View">Veranda View</option>
                <option value="Garden Courtyard">Garden Courtyard</option>
                <option value="Roastery Corner">Roastery Corner</option>
                <option value="Indoor Lounge">Indoor Lounge</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="booking-notes"
              className="mb-1 block text-xs font-light text-neutral-600 dark:text-neutral-400"
            >
              Notes (Optional)
            </label>
            <textarea
              id="booking-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Dietary preferences or special occasion..."
              className="w-full resize-none rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2 text-sm font-light text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-900 dark:border-white/15 dark:bg-neutral-950 dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-white/50"
            />
          </div>

          <button
            type="submit"
            className="mt-1 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
          >
            <Send className="h-4 w-4" />
            Send via WhatsApp
          </button>

          <p className="flex items-center justify-center gap-1.5 text-[11px] font-extralight text-neutral-500 dark:text-neutral-400">
            <MessageCircle className="h-3.5 w-3.5" />
            Opens WhatsApp with your details pre-filled
          </p>
        </form>
      </div>
    </div>
  );

  return (
    <>
      <section
        ref={sectionRef}
        id="booking"
        className="relative z-10 w-full bg-white px-6 py-28 text-neutral-900 transition-colors duration-300 sm:px-10 sm:py-36 lg:px-16 dark:bg-black dark:text-neutral-100"
      >
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <span className="text-xs font-normal tracking-[0.22em] text-neutral-500 uppercase dark:text-neutral-400">
            Reservations
          </span>

          <div className="mt-4 overflow-hidden">
            <motion.h2
              style={{ y: titleY, opacity: titleOpacity }}
              className="text-3xl leading-[1.12] font-light tracking-tight text-neutral-900 will-change-transform sm:text-5xl dark:text-white"
            >
              Save a table above the mist.
            </motion.h2>
          </div>

          <p className="mt-5 max-w-md text-xs leading-relaxed font-extralight tracking-wide text-neutral-600 sm:text-sm dark:text-neutral-400">
            Share your preferred date and time, and our team will confirm your
            table directly on WhatsApp.
          </p>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="mt-9 inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full bg-neutral-900 px-8 py-3.5 text-sm font-medium text-white shadow-sm transition hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
          >
            <CalendarCheck className="h-4 w-4" />
            Reserve a Table
          </button>
        </div>
      </section>

      {mounted && createPortal(modal, document.body)}
    </>
  );
}