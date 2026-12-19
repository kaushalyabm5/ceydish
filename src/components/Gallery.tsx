"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image, { type StaticImageData } from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import storyMain from "@/assets/gallery1.jpg";
import storyDetail from "@/assets/gallery2.jpg";
import storySpace from "@/assets/gallery3.jpg";
import expTea from "@/assets/gallery4.jpg";
import expSpa from "@/assets/gallery5.jpg";
import expCoast from "@/assets/gallery6.jpg";
import expDining from "@/assets/gallery7.jpg";
import heroBg from "@/assets/gallery8.jpg";

interface GalleryPhoto {
  id: string;
  image: StaticImageData;
  alt: string;
  gridClass: string;
}

const photos: GalleryPhoto[] = [
  {
    id: "sanctuary-facade",
    image: heroBg,
    alt: "Morning mist over the Ella cafe courtyard",
    gridClass:
      "col-span-1 sm:col-span-2 md:col-span-6 md:row-span-2 h-[260px] sm:h-[320px] md:h-full",
  },
  {
    id: "courtyard-tea",
    image: expTea,
    alt: "Uva highland tea and pour-over service",
    gridClass: "col-span-1 md:col-span-3 h-[190px] md:h-full",
  },
  {
    id: "stone-detail",
    image: storyDetail,
    alt: "Hand-finished stone and linen textures",
    gridClass: "col-span-1 md:col-span-3 h-[190px] md:h-full",
  },
  {
    id: "thermal-suite",
    image: expSpa,
    alt: "Quiet veranda corner overlooking the hills",
    gridClass: "col-span-1 md:col-span-3 h-[190px] md:h-full",
  },
  {
    id: "coastal-horizon",
    image: expCoast,
    alt: "Golden hour light across the Ella Gap",
    gridClass: "col-span-1 md:col-span-3 h-[190px] md:h-full",
  },
  {
    id: "hearth-table",
    image: expDining,
    alt: "Evening courtyard table with Sri Lankan cafe plates",
    gridClass: "col-span-1 sm:col-span-2 md:col-span-6 h-[210px] md:h-full",
  },
  {
    id: "sunlit-lounge",
    image: storyMain,
    alt: "Open-air lounge with mountain breeze",
    gridClass: "col-span-1 md:col-span-3 h-[190px] md:h-full",
  },
  {
    id: "garden-path",
    image: storySpace,
    alt: "Botanical garden path near the roastery",
    gridClass: "col-span-1 md:col-span-3 h-[190px] md:h-full",
  },
];

export default function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Scroll-scrubbed bottom-to-top masked reveals matching Experiences
  const tagY = useTransform(scrollYProgress, [0.05, 0.26], ["115%", "0%"]);
  const tagOpacity = useTransform(scrollYProgress, [0.05, 0.23], [0, 1]);

  const titleY = useTransform(scrollYProgress, [0.12, 0.34], ["115%", "0%"]);
  const titleOpacity = useTransform(scrollYProgress, [0.12, 0.31], [0, 1]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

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

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev + 1) % photos.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev - 1 + photos.length) % photos.length
        );
      }
    };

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
  }, [activeIndex]);

  const showPrev = () => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev - 1 + photos.length) % photos.length
    );
  };

  const showNext = () => {
    setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % photos.length));
  };

  const lightbox = activePhoto && (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activePhoto.alt}
      onClick={() => setActiveIndex(null)}
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-8"
    >
      <button
        type="button"
        onClick={() => setActiveIndex(null)}
        aria-label="Close image"
        className="fixed top-5 right-5 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-md transition hover:bg-white hover:text-neutral-950"
      >
        <X className="h-4 w-4" />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          showPrev();
        }}
        aria-label="Previous image"
        className="fixed left-3 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-md transition hover:bg-white hover:text-neutral-950 sm:left-6"
        style={{ top: "50%" }}
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        className="relative h-[78vh] w-full max-w-5xl"
      >
        <Image
          src={activePhoto.image}
          alt={activePhoto.alt}
          fill
          placeholder="blur"
          className="object-contain"
        />
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          showNext();
        }}
        aria-label="Next image"
        className="fixed right-3 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-md transition hover:bg-white hover:text-neutral-950 sm:right-6"
        style={{ top: "50%" }}
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="relative z-10 w-full bg-[white] px-6 py-24 text-neutral-900 transition-colors duration-300 sm:px-10 sm:py-32 lg:px-16 dark:bg-black dark:text-neutral-100"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="overflow-hidden">
              <motion.span
                style={{ y: tagY, opacity: tagOpacity }}
                className="block text-xs font-normal tracking-[0.22em] text-neutral-500 uppercase will-change-transform dark:text-neutral-400"
              >
                Gallery
              </motion.span>
            </div>

            <div className="mt-4 max-w-2xl overflow-hidden">
              <motion.h2
                style={{ y: titleY, opacity: titleOpacity }}
                className="text-3xl leading-[1.12] font-light tracking-tight text-[#2b2620] will-change-transform sm:text-5xl dark:text-white"
              >
                Mornings in Ella, roasted and unhurried.
              </motion.h2>
            </div>
          </div>

          <p className="max-w-sm text-xs leading-relaxed font-light tracking-wide text-neutral-800 sm:text-sm dark:text-neutral-400">
            Uva tea pours, small-batch espresso, and misty veranda tables above
            the Ella Gap.
          </p>
        </div>

        {/* Tight Bento Grid */}
        <div className="mt-14 grid grid-flow-dense grid-cols-1 gap-1.5 sm:grid-cols-2 md:auto-rows-[210px] md:grid-cols-12 md:gap-2">
          {photos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`group relative cursor-pointer overflow-hidden rounded-xl bg-neutral-200 transition-transform duration-300 hover:z-10 hover:scale-[1.01] focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:outline-none dark:bg-neutral-900 dark:focus-visible:ring-white ${photo.gridClass}`}
            >
              <Image
                src={photo.image}
                alt={photo.alt}
                fill
                placeholder="blur"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      </div>

      {mounted && createPortal(lightbox, document.body)}
    </section>
  );
}