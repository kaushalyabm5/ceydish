"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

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
  const [openId, setOpenId] = useState<string | null>(faqs[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="w-full relative z-10 bg-[#f3efe6] px-6 py-24 text-neutral-900 transition-colors duration-300 sm:px-10 sm:py-32 lg:px-16 dark:bg-neutral-950 dark:text-neutral-100"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Left: Sticky Editorial Intro */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <span className="text-xs font-normal tracking-[0.22em] text-neutral-500 uppercase dark:text-neutral-400">
              FAQ
            </span>

            <h2 className="mt-4 max-w-md text-3xl leading-[1.12] font-light tracking-tight text-[#2b2620] sm:text-5xl dark:text-white">
              Quiet clarity before you arrive.
            </h2>

            <p className="mt-5 max-w-sm text-xs leading-relaxed font-extralight tracking-wide text-neutral-600 sm:text-sm dark:text-neutral-400">
              A few common details about stays, dining, and tailored requests.
              If you have another question, our team is always glad to help.
            </p>

            <a
              href="#booking"
              className="mt-8 inline-flex items-center justify-center rounded-full border border-neutral-900/20 bg-transparent px-6 py-2.5 text-xs font-normal tracking-wide text-neutral-900 transition hover:bg-neutral-900 hover:text-white sm:text-sm dark:border-white/20 dark:text-white dark:hover:bg-white dark:hover:text-neutral-950"
            >
              Contact Concierge
            </a>
          </div>
        </div>

        {/* Right: Minimalist Accordion List */}
        <div className="divide-y divide-neutral-300/70 border-y border-neutral-300/70 lg:col-span-7 dark:divide-white/10 dark:border-white/10">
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
                  <span className="text-base leading-snug font-light tracking-tight text-[#2b2620] transition-colors sm:text-lg dark:text-white">
                    {item.question}
                  </span>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isOpen
                        ? "border-[#26362b] bg-[#26362b] text-white dark:border-white dark:bg-white dark:text-neutral-950"
                        : "border-neutral-400/50 text-neutral-700 hover:border-neutral-700 dark:border-white/20 dark:text-neutral-300 dark:hover:border-white/50"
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
                    <p className="max-w-2xl pr-12 text-xs leading-relaxed font-extralight tracking-wide text-neutral-600 sm:text-sm dark:text-neutral-300">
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