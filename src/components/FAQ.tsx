"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import faqBg from "@/assets/faq-img.png";
import faqMobileBg from "@/assets/faq-mobile.png";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    id: "check-in-out",
    question: "What are your check-in and check-out times?",
    answer:
      "Check-in begins at 2:00 PM and check-out is at 12:00 PM. Early arrivals and late departures are arranged whenever availability allows—simply let us know ahead of your stay so we can prepare your suite accordingly.",
  },
  {
    id: "airport-transfers",
    question: "Do you arrange private airport transfers?",
    answer:
      "Yes. Our concierge can arrange a private chauffeur-driven vehicle directly from the airport to Ceydish, complete with chilled refreshments and Wi-Fi on board. Flight details can be shared when confirming your booking.",
  },
  {
    id: "breakfast-included",
    question: "Is breakfast included with every stay?",
    answer:
      "Every reservation includes our unhurried morning breakfast—featuring single-origin highland teas, freshly baked pastries, seasonal tropical fruit, and made-to-order coastal dishes served in the courtyard pavilion or your suite.",
  },
  {
    id: "experiences-booking",
    question: "Should we reserve spa treatments or experiences in advance?",
    answer:
      "We recommend booking the Botanical Thermal Sanctuary, Golden Hour Coastal Drift, and Candlelit Hearth Table at least 48 hours prior to arrival to guarantee your preferred time, though same-day requests are accommodated whenever possible.",
  },
  {
    id: "dietary-preferences",
    question: "Can you accommodate specific dietary requirements?",
    answer:
      "Of course. Our kitchen happily tailors menus for vegetarian, vegan, gluten-free, halal, and allergy-sensitive guests. Share your preferences before arrival and every meal will be prepared with care.",
  },
  {
    id: "cancellation-policy",
    question: "What is your cancellation and rescheduling policy?",
    answer:
      "Flexible bookings may be modified or cancelled free of charge up to 7 days before arrival. Within 7 days, deposits can typically be applied as a stay credit toward future dates within 12 months.",
  },
];

export default function FAQ() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openId, setOpenId] = useState<string | null>(faqs[0].id);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Scroll-scrubbed bottom-to-top masked reveal on the main title only
  const titleY = useTransform(scrollYProgress, [0.12, 0.34], ["115%", "0%"]);
  const titleOpacity = useTransform(scrollYProgress, [0.12, 0.31], [0, 1]);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="relative z-10 w-full px-6 py-24 text-white sm:px-10 sm:py-32 lg:px-16"
    >
      {/* Background Image: Mobile (< md) vs Desktop (md+) */}
      <Image
        src={faqMobileBg}
        alt="FAQ background"
        fill
        placeholder="blur"
        className="pointer-events-none object-cover object-center md:hidden"
      />
      <Image
        src={faqBg}
        alt="FAQ background"
        fill
        placeholder="blur"
        className="pointer-events-none hidden object-cover object-center md:block"
      />

      {/* Fixed Dark Overlay (does not change with theme) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-neutral-950/75"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Left: Sticky Editorial Intro */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <span className="text-xs font-normal tracking-[0.22em] text-neutral-300 uppercase">
              FAQ
            </span>

            <div className="mt-4 max-w-md overflow-hidden">
              <motion.h2
                style={{ y: titleY, opacity: titleOpacity }}
                className="text-3xl leading-[1.12] font-light tracking-tight text-white will-change-transform sm:text-5xl"
              >
                Quiet clarity before you arrive.
              </motion.h2>
            </div>

            <p className="mt-5 max-w-sm text-xs leading-relaxed font-extralight tracking-wide text-neutral-200 sm:text-sm">
              A few common details about stays, dining, and tailored requests.
              If you have another question, our team is always glad to help.
            </p>

            <a
              href="#booking"
              className="mt-8 inline-flex items-center justify-center rounded-full border border-white/25 bg-transparent px-6 py-2.5 text-xs font-normal tracking-wide text-white transition hover:bg-white hover:text-neutral-950 sm:text-sm"
            >
              Contact us
            </a>
          </div>
        </div>

        {/* Right: Minimalist Accordion List */}
        <div className="divide-y divide-white/15 border-y border-white/15 lg:col-span-7">
          {faqs.map((item) => {
            const isOpen = openId === item.id;

            return (
              <div key={item.id} className="py-6 sm:py-7">
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="flex w-full cursor-pointer items-center justify-between gap-6 text-left"
                >
                  <span className="text-base leading-snug font-light tracking-tight text-white transition-colors sm:text-lg">
                    {item.question}
                  </span>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isOpen
                        ? "border-white bg-white text-neutral-950"
                        : "border-white/25 text-neutral-200 hover:border-white/60"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>

                {/* Smooth CSS Grid Expand/Collapse */}
                <div
                  id={`faq-panel-${item.id}`}
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen
                      ? "mt-4 grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pr-12 text-xs leading-relaxed font-extralight tracking-wide text-neutral-200 sm:text-sm">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}