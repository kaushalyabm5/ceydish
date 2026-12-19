import Image, { type StaticImageData } from "next/image";
import { ArrowUpRight, Clock, MapPin, Sparkles } from "lucide-react";

import expTea from "@/assets/heroimg.png";
import expSpa from "@/assets/heroimg.png";
import expCoast from "@/assets/heroimg.png";
import expDining from "@/assets/heroimg.png";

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
  featured?: boolean;
}

const experiences: ExperienceItem[] = [
  {
    id: "sunrise-tea",
    tag: "Morning Ritual",
    title: "Estate Sunrise Tea & Courtyard Breakfast",
    description:
      "Begin at first light with single-origin highland infusions, warm sourdough pastries, and tropical fruit served in a quiet garden pavilion.",
    duration: "90 mins",
    location: "East Pavilion",
    includes: "Tasting flight, artisanal breakfast, private table",
    image: expTea,
    alt: "Morning tea and breakfast setup at Ceydish",
    featured: true,
  },
  {
    id: "botanical-spa",
    tag: "Wellness",
    title: "Botanical Thermal & Oil Sanctuary",
    description:
      "A restorative full-body session combining warm herbal compresses, cold-pressed botanical oils, and unhurried steam recovery.",
    duration: "2 hours",
    location: "Spa Wing",
    includes: "Herbal soak, 75-min massage, rest lounge",
    image: expSpa,
    alt: "Calm spa sanctuary interior with natural stone",
  },
  {
    id: "coastal-sail",
    tag: "Exploration",
    title: "Golden Hour Coastal Drift",
    description:
      "Glide along calm shoreline coves aboard a private wooden vessel with chilled citrus refreshments as the sky shifts from amber to indigo.",
    duration: "2.5 hours",
    location: "Private Jetty",
    includes: "Skipper, refreshments, sunset swim stop",
    image: expCoast,
    alt: "Coastal water view at sunset",
  },
  {
    id: "hearth-dining",
    tag: "Culinary",
    title: "Candlelit Hearth & Harvest Table",
    description:
      "An intimate multi-course menu rooted in coastal catch, wood-fired heirloom produce, and sommelier-paired botanicals under open skies.",
    duration: "Evening",
    location: "Roof Terrace",
    includes: "5-course tasting menu, pairing notes, reserved seating",
    image: expDining,
    alt: "Evening dining table lit by warm lamps",
    featured: true,
  },
];

export default function Experiences() {
  return (
    <section
      id="experiences"
      className="w-full relative z-10 bg-white px-6 pt-30 pb-5 text-neutral-900 transition-colors duration-300 sm:px-10 lg:px-16 dark:bg-neutral-950 dark:text-neutral-100"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-normal tracking-[0.22em] text-neutral-500 uppercase dark:text-neutral-400">
              Experiences
            </span>
            <h2 className="mt-4 max-w-2xl text-3xl leading-[1.12] font-light tracking-tight text-neutral-900 sm:text-5xl dark:text-white">
              Curated moments shaped around your pace.
            </h2>
          </div>

          <p className="max-w-md text-xs leading-relaxed font-extralight tracking-wide text-neutral-600 sm:text-sm dark:text-neutral-400">
            Every stay includes access to thoughtfully paced rituals—from quiet
            mornings to unhurried evenings by the water.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {experiences.map((item) => (
            <article
              key={item.id}
              className={`group relative flex min-h-[430px] flex-col justify-end overflow-hidden rounded-3xl border border-neutral-200/80 p-7 text-white transition-all duration-500 sm:min-h-[480px] sm:p-9 dark:border-white/10 ${
                item.featured ? "lg:min-h-[520px]" : ""
              }`}
            >
              {/* Card Background Image */}
              <Image
                src={item.image}
                alt={item.alt}
                fill
                placeholder="blur"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Rich Gradient Overlay (keeps photo vivid at top, high contrast at bottom) */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/20 transition-opacity duration-500 group-hover:from-black/95"
              />

              {/* Top Pill */}
              <div className="relative z-10 mb-auto flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/35 px-3.5 py-1 text-[11px] font-light tracking-[0.16em] text-white/95 uppercase backdrop-blur-md">
                  <Sparkles className="h-3 w-3" />
                  {item.tag}
                </span>

                <a
                  href="#booking"
                  aria-label={`Reserve ${item.title}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-md transition hover:bg-white hover:text-neutral-950"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              {/* Card Body Information */}
              <div className="relative z-10 mt-12">
                <h3 className="text-2xl leading-snug font-light tracking-tight text-white sm:text-3xl">
                  {item.title}
                </h3>

                <p className="mt-3 max-w-xl text-xs leading-relaxed font-extralight tracking-wide text-neutral-200 sm:text-sm">
                  {item.description}
                </p>

                {/* Metadata Strip */}
                <dl className="mt-6 grid grid-cols-1 gap-3 border-t border-white/20 pt-5 text-xs sm:grid-cols-2">
                  <div className="flex items-center gap-2 text-neutral-200">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-white/75" />
                    <span className="font-light">{item.duration}</span>
                    <span className="text-white/40">•</span>
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-white/75" />
                    <span className="font-light">{item.location}</span>
                  </div>

                  <div className="text-neutral-300 sm:text-right">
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
    </section>
  );
}