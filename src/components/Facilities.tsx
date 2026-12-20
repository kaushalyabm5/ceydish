"use client";

import { useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  Coffee,
  Flame,
  Leaf,
  Mountain,
  ShoppingBag,
  Sparkles,
  SunMedium,
  Wifi,
} from "lucide-react";
import f1 from "@/assets/f1.jpg";
import f2 from "@/assets/f2.jpg";
import f3 from "@/assets/f3.jpg";
import f4 from "@/assets/f4.jpg";
import f5 from "@/assets/f5.jpg";
import f6 from "@/assets/f6.jpg";
import f7 from "@/assets/f7.jpg";
import f8 from "@/assets/f8.jpg";

interface FacilityItem {
  id: string;
  code: string;
  title: string;
  tag: string;
  hours: string;
  description: string;
  image: StaticImageData;
  imageAlt: string;
  icon: typeof Coffee;
}

const facilities: FacilityItem[] = [
  {
    id: "veranda",
    code: "01",
    title: "Mist-Facing Veranda",
    tag: "Ella Gap Views",
    hours: "06:30 – 11:00",
    description:
      "Timber-framed seating oriented toward morning cloud drifts, rail-line horizons, and unhurried sunrise pours.",
    image: f1,
    imageAlt: "Morning coffee on a mist-facing veranda in Ella",
    icon: Mountain,
  },
  {
    id: "roastery",
    code: "02",
    title: "Small-Batch Roastery Bar",
    tag: "Uva & Highland Lots",
    hours: "07:00 – 19:00",
    description:
      "On-site drum roasting, V60 & Kalita slow bars, and tasting flights guided by our head baristas.",
    image: f2,
    imageAlt: "Specialty coffee bar and pour-over brewing setup",
    icon: Flame,
  },
  {
    id: "tea-sanctuary",
    code: "03",
    title: "Botanical Tea Sanctuary",
    tag: "Single-Estate Infusions",
    hours: "08:00 – 20:00",
    description:
      "Hand-picked Ceylon black, silver tips, and wild mountain herbs steeped tableside in stoneware.",
    image: f3,
    imageAlt: "Stoneware teapot and botanical tea service",
    icon: Leaf,
  },
  {
    id: "courtyard",
    code: "04",
    title: "Stone Courtyard",
    tag: "Acoustic Shelter",
    hours: "All Day",
    description:
      "Cool lime-plastered walls and fern-lined pockets built for quiet afternoon reading after the trails.",
    image: f4,
    imageAlt: "Quiet stone cafe courtyard with natural light",
    icon: SunMedium,
  },
  {
    id: "study-alcoves",
    code: "05",
    title: "Fiber Study Alcoves",
    tag: "Power & Calm",
    hours: "07:00 – 21:30",
    description:
      "Low-glare warm lamps, universal sockets, and reliable high-speed connectivity tucked away from the bar.",
    image: f5,
    imageAlt: "Warm wooden cafe desk with calm lighting",
    icon: Wifi,
  },
  {
    id: "pantry",
    code: "06",
    title: "Bean & Ceramic Pantry",
    tag: "Take Home Ella",
    hours: "08:00 – 21:00",
    description:
      "Custom-grind retail pouches, hand-thrown vessels, and kithul pairings packed for onward travel.",
    image: f6,
    imageAlt: "Roasted coffee beans and ceramic vessels",
    icon: ShoppingBag,
  },
  {
    id: "kitchen",
    code: "07",
    title: "All-Day Veranda Kitchen",
    tag: "Seasonal Plates",
    hours: "07:00 – 21:30",
    description:
      "Sourdough bakes, cardamom toast, and evening banana-leaf suppers crafted with hill-country produce.",
    image: f7,
    imageAlt: "Artisanal cafe plates served on dark stone",
    icon: Coffee,
  },
  {
    id: "tasting-table",
    code: "08",
    title: "Private Tasting Table",
    tag: "By Reservation",
    hours: "By Appointment",
    description:
      "An intimate 6-seat slate table for cupping sessions, small gatherings, and unhurried pairings.",
    image: f8,
    imageAlt: "Intimate dining and tasting table interior",
    icon: Sparkles,
  },
];

const MotionImage = motion.create(Image);

export default function Facilities() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string>(facilities[0].id);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const titleY = useTransform(scrollYProgress, [0.05, 0.28], ["115%", "0%"]);
  const titleOpacity = useTransform(scrollYProgress, [0.05, 0.25], [0, 1]);

  const activeFacility =
    facilities.find((item) => item.id === activeId) ?? facilities[0];
  const ActiveIcon = activeFacility.icon;

  return (
    <section
      ref={sectionRef}
      id="facilities"
      className="relative z-10 w-full overflow-x-clip bg-white px-6 py-24 text-neutral-900 transition-colors duration-300 sm:px-10 lg:px-16 dark:bg-black dark:text-neutral-100"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-neutral-900/10 pb-10 md:flex-row md:items-end dark:border-white/10">
          <div>
            <span className="text-xs font-normal tracking-[0.22em] text-neutral-500 uppercase dark:text-neutral-400">
              Facilities
            </span>
            <div className="mt-3 overflow-hidden">
              <motion.h2
                style={{ y: titleY, opacity: titleOpacity }}
                className="text-3xl leading-[1.1] font-light tracking-tight text-[#2b2620] will-change-transform sm:text-5xl dark:text-white"
              >
                Spaces shaped for the hills.
              </motion.h2>
            </div>
          </div>

          <p className="max-w-md text-sm leading-relaxed font-light text-neutral-600 dark:text-neutral-400">
            Click any space to inspect its atmosphere, hours, and craft—designed
            for quiet mornings and unhurried evenings in Ella.
          </p>
        </div>

        {/* Editorial Split Showcase (Click-to-Switch Preview Plate, First Card Default) */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left: Clickable Editorial Index */}
          <div className="divide-y divide-neutral-900/10 border-y border-neutral-900/10 lg:col-span-7 dark:divide-white/10 dark:border-white/10">
            {facilities.map((item) => {
              const Icon = item.icon;
              const isActive = item.id === activeFacility.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  aria-pressed={isActive}
                  className={`group flex w-full cursor-pointer items-start justify-between gap-4 py-5 text-left transition-colors duration-300 ${
                    isActive
                      ? "text-neutral-950 dark:text-white"
                      : "text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
                  }`}
                >
                  <div className="flex min-w-0 items-start gap-4">
                    <span
                      className={`mt-1 font-mono text-xs transition-colors ${
                        isActive ? "text-[#b48a3c]" : "text-neutral-400"
                      }`}
                    >
                      {item.code}
                    </span>

                    <div
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isActive
                          ? "border-[#c6a45c] bg-[#c6a45c]/12 text-[#9c7832] dark:text-[#e2c275]"
                          : "border-neutral-900/10 text-neutral-600 group-hover:border-neutral-900/30 dark:border-white/15 dark:text-neutral-400"
                      }`}
                    >
                      <Icon className="h-4 w-4 stroke-[1.5]" />
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3 className="text-lg font-light tracking-tight sm:text-xl">
                          {item.title}
                        </h3>
                        <span className="text-[10px] tracking-[0.2em] text-neutral-500 uppercase dark:text-neutral-400">
                          {item.tag}
                        </span>
                      </div>

                      <p
                        className={`mt-1.5 max-w-xl text-sm leading-relaxed font-light transition-opacity duration-300 ${
                          isActive
                            ? "text-neutral-600 opacity-100 dark:text-neutral-300"
                            : "text-neutral-500 opacity-80 dark:text-neutral-500"
                        }`}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Sticky Editorial Preview Plate (Defaults to first facility) */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-neutral-900/10 bg-[#f9f7f2] shadow-xl dark:border-white/10 dark:bg-neutral-950">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-200 dark:bg-neutral-900">
                <AnimatePresence mode="wait" initial={false}>
                  <MotionImage
                    key={activeFacility.id}
                    src={activeFacility.image}
                    alt={activeFacility.imageAlt}
                    fill
                    placeholder="blur"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="object-cover"
                  />
                </AnimatePresence>

                <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/55 px-3.5 py-1.5 text-xs text-white backdrop-blur-md">
                  <ActiveIcon className="h-3.5 w-3.5 text-[#e2c275]" />
                  <span>{activeFacility.code}</span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between gap-4 border-b border-neutral-900/10 pb-4 dark:border-white/10">
                  <div>
                    <p className="text-[10px] tracking-[0.22em] text-neutral-500 uppercase dark:text-neutral-400">
                      {activeFacility.tag}
                    </p>
                    <h3 className="mt-1 text-2xl font-light tracking-tight text-neutral-900 dark:text-white">
                      {activeFacility.title}
                    </h3>
                  </div>

                  <span className="rounded-full border border-[#c6a45c]/40 bg-[#c6a45c]/10 px-3 py-1 font-mono text-[11px] text-[#9c7832] dark:text-[#e2c275]">
                    {activeFacility.hours}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed font-light text-neutral-600 dark:text-neutral-300">
                  {activeFacility.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}