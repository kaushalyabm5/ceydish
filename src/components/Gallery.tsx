"use client";

import { useEffect, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

import storyMain from "@/assets/heroimg.png";
import storyDetail from "@/assets/heroimg.png";
import storySpace from "@/assets/heroimg.png";
import expTea from "@/assets/heroimg.png";
import expSpa from "@/assets/heroimg.png";
import expCoast from "@/assets/heroimg.png";
import expDining from "@/assets/heroimg.png";
import heroBg from "@/assets/heroimg.png";

interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  image: StaticImageData;
  alt: string;
  gridClass: string;
  tiltClass: string;
  delayMs: number;
}

const photos: GalleryPhoto[] = [
  {
    id: "sanctuary-facade",
    title: "Morning Sanctuary",
    caption: "First light across the courtyard facade",
    image: heroBg,
    alt: "Ceydish hotel exterior in soft morning light",
    gridClass: "md:col-span-5 md:row-span-2 min-h-[340px] md:min-h-[520px]",
    tiltClass: "-rotate-1 hover:rotate-0",
    delayMs: 0,
  },
  {
    id: "courtyard-tea",
    title: "Estate Tea Ritual",
    caption: "Highland infusions served at an unhurried pace",
    image: expTea,
    alt: "Morning tea service at Ceydish",
    gridClass: "md:col-span-4 min-h-[250px]",
    tiltClass: "rotate-1 hover:rotate-0",
    delayMs: 80,
  },
  {
    id: "stone-detail",
    title: "Tactile Calm",
    caption: "Hand-finished stone and natural linen textures",
    image: storyDetail,
    alt: "Natural stone and linen textures",
    gridClass: "md:col-span-3 min-h-[250px]",
    tiltClass: "-rotate-2 hover:rotate-0",
    delayMs: 140,
  },
  {
    id: "thermal-suite",
    title: "Botanical Stillness",
    caption: "Quiet recovery inside the spa wing",
    image: expSpa,
    alt: "Spa sanctuary interior",
    gridClass: "md:col-span-3 min-h-[250px]",
    tiltClass: "rotate-1.5 hover:rotate-0",
    delayMs: 200,
  },
  {
    id: "coastal-horizon",
    title: "Golden Drift",
    caption: "Evening reflections along the shoreline",
    image: expCoast,
    alt: "Coastal horizon at sunset",
    gridClass: "md:col-span-4 min-h-[250px]",
    tiltClass: "-rotate-1 hover:rotate-0",
    delayMs: 260,
  },
  {
    id: "hearth-table",
    title: "Hearth & Harvest",
    caption: "Candlelit courses under open skies",
    image: expDining,
    alt: "Evening dining table at Ceydish",
    gridClass: "md:col-span-6 min-h-[290px]",
    tiltClass: "rotate-1 hover:rotate-0",
    delayMs: 320,
  },
  {
    id: "sunlit-lounge",
    title: "Open Architecture",
    caption: "Cross-breezes and framed garden views",
    image: storyMain,
    alt: "Sunlit lounge space at Ceydish",
    gridClass: "md:col-span-3 min-h-[290px]",
    tiltClass: "-rotate-1.5 hover:rotate-0",
    delayMs: 380,
  },
  {
    id: "garden-path",
    title: "Quiet Grounds",
    caption: "Botanical pathways connecting every pavilion",
    image: storySpace,
    alt: "Lush garden pathway at Ceydish",
    gridClass: "md:col-span-3 min-h-[290px]",
    tiltClass: "rotate-1 hover:rotate-0",
    delayMs: 440,
  },
];

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  // Lock scroll & support Escape / Arrow keys in lightbox
  useEffect(() => {
    if (activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % photos.length));
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev - 1 + photos.length) % photos.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex]);

  const showPrev = () => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev - 1 + photos.length) % photos.length
    );
  };

  const showNext = () => {
    setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % photos.length));
  };

  return (
    <section
      id="gallery"
      className="w-full relative z-10 bg-[#f3efe6] px-6 py-24 text-neutral-900 transition-colors duration-300 sm:px-10 sm:py-32 lg:px-16 dark:bg-neutral-950 dark:text-neutral-100"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-normal tracking-[0.22em] text-neutral-500 uppercase dark:text-neutral-400">
              Gallery
            </span>
            <h2 className="mt-4 max-w-2xl text-3xl leading-[1.12] font-light tracking-tight text-[#2b2620] sm:text-5xl dark:text-white">
              Frames from a slower stay.
            </h2>
          </div>

          <p className="max-w-sm text-xs leading-relaxed font-extralight tracking-wide text-neutral-600 sm:text-sm dark:text-neutral-400">
            Select any photograph in the collage to inspect the details up close.
          </p>
        </div>

        {/* Animated Collage Grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-12 md:gap-6">
          {photos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              style={{ animationDelay: `${photo.delayMs}ms` }}
              className={`group gallery-collage-card relative cursor-pointer overflow-hidden rounded-2xl border border-black/10 bg-neutral-200 text-left shadow-sm transition-all duration-500 ease-out hover:z-20 hover:scale-[1.02] hover:shadow-2xl focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:outline-none dark:border-white/10 dark:bg-neutral-900 dark:focus-visible:ring-white ${photo.gridClass} ${photo.tiltClass}`}
            >
              <Image
                src={photo.image}
                alt={photo.alt}
                fill
                placeholder="blur"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
              />

              {/* Subtle Hover Scrim */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100"
              />

              {/* Expand Icon */}
              <span className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white opacity-0 backdrop-blur-md transition duration-300 group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>

              {/* Caption */}
              <div className="relative z-10 flex h-full flex-col justify-end p-5 text-white">
                <p className="text-base font-light tracking-tight">
                  {photo.title}
                </p>
                <p className="mt-0.5 text-xs font-extralight text-white/80">
                  {photo.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setActiveIndex(null)}
          className="lightbox-backdrop fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="lightbox-panel relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-neutral-950 text-white shadow-2xl"
          >
            {/* Top Controls */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
              <div>
                <p className="text-sm font-normal tracking-wide text-white">
                  {activePhoto.title}
                </p>
                <p className="text-xs font-extralight text-neutral-400">
                  {activeIndex + 1} / {photos.length}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close photo preview"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Large Image Stage */}
            <div className="relative flex min-h-[320px] flex-1 items-center justify-center bg-black sm:min-h-[480px]">
              <Image
                src={activePhoto.image}
                alt={activePhoto.alt}
                fill
                placeholder="blur"
                className="object-contain p-3 sm:p-6"
              />

              {/* Prev / Next Buttons */}
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photo"
                className="absolute left-3 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-md transition hover:bg-black/80 sm:left-5"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="absolute right-3 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-md transition hover:bg-black/80 sm:right-5"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Bottom Caption */}
            <div className="border-t border-white/10 px-5 py-4 text-xs font-extralight tracking-wide text-neutral-300 sm:px-6 sm:text-sm">
              {activePhoto.caption}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}