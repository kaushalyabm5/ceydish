"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image, { type StaticImageData } from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Clock,
  Coffee,
  MapPin,
  X,
} from "lucide-react";

import expTea from "@/assets/exp-img1.jpg";
import expRoast from "@/assets/exp-img2.jpg";
import expTrain from "@/assets/exp-img3.jpg";
import expTable from "@/assets/exp-img4.jpg";

interface ExperienceItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  duration: string;
  location: string;
  includes: string;
  image: StaticImageData;
  alt: string;
  priceNote: string;
  schedule: string;
  highlights: string[];
  goodToKnow: string;
}

const experiences: ExperienceItem[] = [
  {
    id: "uva-highland-cupping",
    tag: "Uva Terroir",
    title: "Highland Tea & Pour-Over Flight",
    description:
      "Taste single-estate Uva black teas alongside washed Arabica pour-overs as morning mist lifts across the Ella Gap.",
    duration: "60 mins",
    location: "Veranda Bar",
    includes: "3-cup flight, jaggery pairing",
    image: expTea,
    alt: "Highland tea and pour-over coffee served overlooking Ella",
    priceNote: "From LKR 3,800 / guest",
    schedule: "Daily · 07:30 – 10:30",
    highlights: [
      "Side-by-side tasting of Uva BOPF, highland green, and single-origin V60",
      "Paired with palm treacle (kithul pani) and warm buttered toast",
      "Guided brewing notes from our head barista",
    ],
    goodToKnow: "Best seated along the east rail before 09:00 for clear valley views.",
  },
  {
    id: "small-batch-roasting",
    tag: "Roastery",
    title: "Small-Batch Ceylon Bean Roasting",
    description:
      "Watch drum roasting up close, smell freshly cracked hill-country beans, and take home a sealed bag ground to your brewer.",
    duration: "75 mins",
    location: "Roast Corner",
    includes: "Guided tasting, 200g roast bag",
    image: expRoast,
    alt: "Freshly roasted coffee beans at the Ceydish cafe counter",
    priceNote: "From LKR 5,400 / guest",
    schedule: "Tue – Sun · 11:00 & 15:00",
    highlights: [
      "First-crack aroma session and roast-profile comparison",
      "Espresso & cortado pull from the same morning batch",
      "Custom grind for pour-over, AeroPress, or moka pot",
    ],
    goodToKnow: "Limited to 6 seats per session; allow 24 hours degassing for whole bean.",
  },
  {
    id: "demodara-rail-morning",
    tag: "Hill Country",
    title: "Nine Arches & Viaduct Walk",
    description:
      "Set out after espresso for a shaded jungle-edge walk toward Demodara’s viaduct, returning for iced kithul lattes.",
    duration: "2 hours",
    location: "Ella Station Trail",
    includes: "Route map, chilled kithul latte",
    image: expTrain,
    alt: "Mist over the hill country railway near Ella",
    priceNote: "From LKR 2,900 / guest",
    schedule: "Daily · 06:45 departure",
    highlights: [
      "Curated walking pin & train-timing check before you step out",
      "Refillable water flask and light cardamom biscuit pack",
      "Reserved iced kithul latte waiting on your return",
    ],
    goodToKnow: "Wear closed-toe shoes; active rail tracks require caution at crossings.",
  },
  {
    id: "kandy-ella-supper",
    tag: "Table",
    title: "Lamprais & Cold-Brew Supper",
    description:
      "Unwind after Little Adam’s Peak with banana-leaf baked rice, blistered greens, and slow-steeped Sri Lankan cold brew.",
    duration: "Evening",
    location: "Garden Courtyard",
    includes: "Plated supper, cold-brew carafe",
    image: expTable,
    alt: "Evening courtyard table with Sri Lankan cafe dishes",
    priceNote: "From LKR 4,600 / guest",
    schedule: "Daily · 18:00 – 21:30",
    highlights: [
      "Heirloom rice steamed in banana leaf with sambols and cutlets",
      "18-hour cold-brew tonic or spiced cinnamon espresso pour",
      "Vegetarian and plant-based preparations available on request",
    ],
    goodToKnow: "Table holds for 15 minutes past reservation time.",
  },
];

export default function Experiences() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<ExperienceItem | null>(null);
  const [mounted, setMounted] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Scroll-scrubbed bottom-to-top masked reveals matching OurStory
  const tagY = useTransform(scrollYProgress, [0.05, 0.26], ["115%", "0%"]);
  const tagOpacity = useTransform(scrollYProgress, [0.05, 0.23], [0, 1]);

  const titleY = useTransform(scrollYProgress, [0.12, 0.34], ["115%", "0%"]);
  const titleOpacity = useTransform(scrollYProgress, [0.12, 0.31], [0, 1]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!selected) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };

    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevLenisOverflow = html.dataset.lenisPrevent;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    html.dataset.lenisPrevent = "true";

    const lenis = (
      window as unknown as {
        __lenis?: { stop?: () => void; start?: () => void };
      }
    ).__lenis;
    lenis?.stop?.();

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      if (prevLenisOverflow === undefined) {
        delete html.dataset.lenisPrevent;
      } else {
        html.dataset.lenisPrevent = prevLenisOverflow;
      }
      lenis?.start?.();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selected]);

  const modalContent = (
    <AnimatePresence>
      {selected && (
        <motion.div
          key="exp-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => setSelected(null)}
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 px-4 pt-20 pb-6 backdrop-blur-sm sm:pt-24 sm:pb-8"
        >
          <motion.div
            key={selected.id}
            role="dialog"
            aria-modal="true"
            aria-labelledby="exp-modal-title"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 flex w-full max-w-[min(92vw,31rem)] flex-col overflow-hidden rounded-3xl border border-neutral-200/80 bg-white text-neutral-900 shadow-2xl sm:aspect-square dark:border-white/15 dark:bg-neutral-950 dark:text-neutral-100"
          >
            {/* Header Image */}
            <div className="relative h-28 w-full shrink-0 overflow-hidden sm:h-40">
              <Image
                src={selected.image}
                alt={selected.alt}
                fill
                placeholder="blur"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
              />

              <span className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/45 px-3 py-1 text-[10px] font-light tracking-[0.16em] text-white uppercase backdrop-blur-md">
                <Coffee className="h-3 w-3" />
                {selected.tag}
              </span>

              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="absolute top-3 right-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-md transition hover:bg-white hover:text-neutral-950"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body (no scrollbar, full details on mobile & desktop) */}
            <div className="flex min-h-0 flex-1 flex-col justify-between overflow-hidden p-4 sm:p-6">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3
                    id="exp-modal-title"
                    className="text-base font-light tracking-tight text-neutral-900 sm:text-xl dark:text-white"
                  >
                    {selected.title}
                  </h3>
                  <span className="text-[11px] font-normal tracking-wide text-neutral-500 dark:text-neutral-400">
                    {selected.priceNote}
                  </span>
                </div>

                <p className="mt-1.5 text-[11px] leading-relaxed font-light text-neutral-600 sm:mt-2 sm:text-xs dark:text-neutral-300">
                  {selected.description}
                </p>

                {/* Quick Specs */}
                <div className="mt-3 grid grid-cols-2 gap-2 rounded-2xl border border-neutral-200/80 bg-neutral-50 p-2.5 text-[11px] sm:mt-3.5 sm:gap-2.5 sm:p-3 dark:border-white/10 dark:bg-white/[0.03]">
                  <div>
                    <p className="text-[9px] tracking-[0.14em] text-neutral-500 uppercase">
                      Timing
                    </p>
                    <p className="mt-0.5 font-normal text-neutral-900 dark:text-white">
                      {selected.schedule}
                    </p>
                  </div>
                  <div>
                    <p className="text-[9px] tracking-[0.14em] text-neutral-500 uppercase">
                      Duration &amp; Spot
                    </p>
                    <p className="mt-0.5 font-normal text-neutral-900 dark:text-white">
                      {selected.duration} · {selected.location}
                    </p>
                  </div>
                </div>

                {/* Highlights */}
                <ul className="mt-3 space-y-1.5 text-[11px] text-neutral-700 sm:mt-3.5 dark:text-neutral-300">
                  {selected.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#26362b] dark:text-white" />
                      <span className="font-light">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-3 border-t border-neutral-200/80 pt-2.5 text-[10px] font-extralight text-neutral-500 sm:pt-3 dark:border-white/10 dark:text-neutral-400">
                {selected.goodToKnow}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <section
      ref={sectionRef}
      id="experiences"
      className="relative z-10 w-full bg-white px-6 pt-20 pb-15 text-neutral-900 transition-colors duration-300 sm:px-10 lg:px-16 dark:bg-[black] dark:text-neutral-100"
    >
      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="overflow-hidden">
              <motion.span
                style={{ y: tagY, opacity: tagOpacity }}
                className="block text-xs font-normal tracking-[0.22em] text-neutral-500 uppercase will-change-transform dark:text-neutral-400"
              >
                Experiences
              </motion.span>
            </div>

            <div className="mt-4 max-w-2xl overflow-hidden">
              <motion.h2
                style={{ y: titleY, opacity: titleOpacity }}
                className="text-3xl leading-[1.12] font-light tracking-tight text-neutral-900 will-change-transform sm:text-5xl dark:text-white"
              >
                Hill-country rituals poured fresh in Ella.
              </motion.h2>
            </div>
          </div>

          <p className="max-w-md text-xs leading-relaxed font-extralight tracking-wide text-neutral-600 sm:text-sm dark:text-neutral-400">
            From Uva tea tastings and small-batch roasts to misty rail-side
            mornings, every table is paced for the highlands.
          </p>
        </div>

        {/* All 4 Square Cards Visible Together (4-up on desktop, 2-up on tablet) */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {experiences.map((item) => (
            <article
              key={item.id}
              onClick={() => setSelected(item)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelected(item);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`View details for ${item.title}`}
              className="group relative z-10 flex aspect-square w-full cursor-pointer flex-col justify-end overflow-hidden rounded-3xl border border-neutral-200/80 p-5 text-left text-white transition-all duration-500 focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:outline-none sm:p-6 dark:border-white/10"
            >
              {/* Card Background Image */}
              <Image
                src={item.image}
                alt={item.alt}
                fill
                placeholder="blur"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Rich Gradient Overlay */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/25 transition-opacity duration-500 group-hover:from-black/95"
              />

              {/* Top Pill */}
              <div className="relative z-10 mb-auto flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-black/35 px-3 py-1 text-[10px] font-light tracking-[0.14em] text-white/95 uppercase backdrop-blur-md">
                  <Coffee className="h-2.5 w-2.5" />
                  {item.tag}
                </span>

                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-md transition group-hover:bg-white group-hover:text-neutral-950"
                >
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>

              {/* Card Body Information */}
              <div className="relative z-10 flex flex-col">
                <h3 className="line-clamp-2 text-lg leading-snug font-light tracking-tight text-white">
                  {item.title}
                </h3>

                <p className="mt-2 line-clamp-2 text-[11px] leading-relaxed font-extralight text-neutral-200">
                  {item.description}
                </p>

                {/* Metadata Strip */}
                <dl className="mt-3.5 space-y-1.5 border-t border-white/20 pt-3 text-[11px]">
                  <div className="flex items-center gap-1.5 text-neutral-200">
                    <Clock className="h-3 w-3 shrink-0 text-white/75" />
                    <span className="font-light">{item.duration}</span>
                    <span className="text-white/40">•</span>
                    <MapPin className="h-3 w-3 shrink-0 text-white/75" />
                    <span className="truncate font-light">{item.location}</span>
                  </div>

                  <div className="truncate text-neutral-300">
                    <span className="font-extralight">Includes: </span>
                    <span className="font-light text-white/95">
                      {item.includes}
                    </span>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </div>
      </div>

      {mounted && createPortal(modalContent, document.body)}
    </section>
  );
}