"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

interface ReviewItem {
  id: string;
  quote: string;
  guest: string;
  country: string;
  avatar: string;
  avatarAlt: string;
  visitNote: string;
  rating: number;
}

const reviews: ReviewItem[] = [
  {
    id: "review-1",
    quote:
      "Morning mist over the Ella Gap, a washed highland pour-over, and warm cardamom toast on the veranda. It felt calm, unhurried, and deeply rooted in Uva.",
    guest: "Claire Henderson",
    country: "United Kingdom",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=240&q=80",
    avatarAlt: "Portrait of Claire Henderson",
    visitNote: "Veranda Pour-Over & Tea Flight",
    rating: 5,
  },
  {
    id: "review-2",
    quote:
      "Easily my favorite stop after the Nine Arches walk. The iced kithul latte is balanced without being overly sweet, and the courtyard stays cool all afternoon.",
    guest: "Nadeesha Perera",
    country: "Sri Lanka",
    avatar:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=240&q=80",
    avatarAlt: "Portrait of Nadeesha Perera",
    visitNote: "Roastery Corner & Iced Kithul Latte",
    rating: 5,
  },
  {
    id: "review-3",
    quote:
      "Watching small-batch Ceylon beans crack while rain drifted across the hills was unforgettable. Brought two bags home ground for V60 and still taste Ella every morning.",
    guest: "Daniela Meyer",
    country: "Switzerland",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=240&q=80",
    avatarAlt: "Portrait of Daniela Meyer",
    visitNote: "Small-Batch Roasting Session",
    rating: 5,
  },
  {
    id: "review-4",
    quote:
      "Quiet stone tables, zero rush, and genuinely attentive baristas. Their evening banana-leaf supper paired with cold brew was the highlight of our hill-country trip.",
    guest: "Marcus Lindqvist",
    country: "Sweden",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=240&q=80",
    avatarAlt: "Portrait of Marcus Lindqvist",
    visitNote: "Garden Courtyard Supper",
    rating: 5,
  },
];

const CARD_TRANSITION = {
  duration: 0.75,
  ease: [0.22, 1, 0.36, 1] as const,
};

export default function Reviews() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Scroll-scrubbed bottom-to-top masked reveals on small & main title only
  const tagY = useTransform(scrollYProgress, [0.05, 0.26], ["115%", "0%"]);
  const tagOpacity = useTransform(scrollYProgress, [0.05, 0.23], [0, 1]);

  const titleY = useTransform(scrollYProgress, [0.12, 0.34], ["115%", "0%"]);
  const titleOpacity = useTransform(scrollYProgress, [0.12, 0.31], [0, 1]);

  const total = reviews.length;

  useEffect(() => {
    if (isPaused) return;

    const id = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3200);

    return () => window.clearInterval(id);
  }, [isPaused, total]);

  const goPrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const visibleCards = reviews.map((item, idx) => {
    let offset = idx - activeIndex;
    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;
    return { item, idx, offset };
  });

  const activeReview = reviews[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="reviews"
      className="relative z-10 w-full overflow-hidden bg-white px-6 pt-12 pb-12 text-neutral-900 transition-colors duration-300 sm:px-10 lg:px-16 dark:bg-black dark:text-neutral-100"
    >
      <div className="mx-auto max-w-7xl">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="overflow-hidden">
            <motion.span
              style={{ y: tagY, opacity: tagOpacity }}
              className="block text-xs font-normal tracking-[0.22em] text-neutral-500 uppercase will-change-transform dark:text-neutral-400"
            >
              Reviews
            </motion.span>
          </div>

          <div className="mt-4 overflow-hidden">
            <motion.h2
              style={{ y: titleY, opacity: titleOpacity }}
              className="text-3xl leading-[1.12] font-light tracking-tight text-neutral-900 will-change-transform sm:text-5xl dark:text-white"
            >
              Poured, shared, and remembered in Ella.
            </motion.h2>
          </div>
        </div>

        {/* Mobile (< md): Full-height auto-expanding single card with side arrows */}
        <div
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          className="relative mt-10 flex items-center md:hidden"
        >
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous review"
            className="absolute -left-2 z-30 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-neutral-300/90 bg-white/95 text-neutral-900 shadow-md backdrop-blur-sm transition hover:bg-neutral-900 hover:text-white dark:border-white/15 dark:bg-neutral-900/95 dark:text-white dark:hover:bg-white dark:hover:text-neutral-950"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="w-full px-4">
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={activeReview.id}
                initial={{
                  opacity: 0,
                  x: direction * 36,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                exit={{
                  opacity: 0,
                  x: -direction * 36,
                }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="flex min-h-[270px] w-full flex-col justify-between rounded-3xl border border-neutral-300/90 bg-[#f9f7f2] p-5 shadow-lg dark:border-white/10 dark:bg-neutral-950"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div
                      className="flex items-center gap-1 text-neutral-900 dark:text-amber-300"
                      aria-label={`${activeReview.rating} out of 5 stars`}
                    >
                      {Array.from({ length: activeReview.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>

                    <Quote className="h-4 w-4 text-neutral-300 dark:text-neutral-700" />
                  </div>

                  <p className="mt-4 text-sm leading-relaxed font-light tracking-wide text-neutral-700 dark:text-neutral-200">
                    “{activeReview.quote}”
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-neutral-200/80 pt-3.5 dark:border-white/10">
                  <img
                    src={activeReview.avatar}
                    alt={activeReview.avatarAlt}
                    className="h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-black/10 dark:ring-white/15"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-normal tracking-wide text-neutral-900 dark:text-white">
                      {activeReview.guest}
                    </p>
                    <p className="truncate text-xs font-extralight text-neutral-500 dark:text-neutral-400">
                      {activeReview.country} · {activeReview.visitNote}
                    </p>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next review"
            className="absolute -right-2 z-30 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-neutral-300/90 bg-white/95 text-neutral-900 shadow-md backdrop-blur-sm transition hover:bg-neutral-900 hover:text-white dark:border-white/15 dark:bg-neutral-900/95 dark:text-white dark:hover:bg-white dark:hover:text-neutral-950"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Tablet & Desktop (md+): Smooth 3-Card Carousel with side arrows */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative mt-14 hidden h-[310px] w-full items-center justify-center md:flex lg:h-[330px]"
        >
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous review"
            className="absolute left-2 z-30 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-neutral-300/90 bg-white/90 text-neutral-900 shadow-lg backdrop-blur-md transition hover:scale-105 hover:bg-neutral-900 hover:text-white lg:left-6 dark:border-white/15 dark:bg-neutral-900/90 dark:text-white dark:hover:bg-white dark:hover:text-neutral-950"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <AnimatePresence initial={false} mode="popLayout">
            {visibleCards.map(({ item, offset }) => {
              const isCenter = offset === 0;
              const isVisible = Math.abs(offset) <= 1;

              if (!isVisible) return null;

              const xPercent = offset * 96;
              const scale = isCenter ? 1 : 0.9;
              const opacity = isCenter ? 1 : 0.55;
              const zIndex = isCenter ? 20 : 10;

              return (
                <motion.article
                  key={item.id}
                  onClick={() => {
                    if (offset < 0) goPrev();
                    if (offset > 0) goNext();
                  }}
                  initial={{
                    x: `${direction * 140}%`,
                    scale: 0.88,
                    opacity: 0,
                  }}
                  animate={{
                    x: `${xPercent}%`,
                    scale,
                    opacity,
                  }}
                  exit={{
                    x: `${-direction * 140}%`,
                    scale: 0.88,
                    opacity: 0,
                  }}
                  transition={CARD_TRANSITION}
                  style={{ zIndex }}
                  className={`absolute flex min-h-[290px] w-[36%] max-w-[440px] flex-col justify-between rounded-3xl border p-6 will-change-transform lg:p-7 ${
                    isCenter
                      ? "cursor-default border-neutral-300/90 bg-[#f9f7f2] shadow-2xl dark:border-white/10 dark:bg-black"
                      : "cursor-pointer border-neutral-200/80 bg-[#f9f7f2]/80 shadow-md dark:border-white/10 dark:bg-black/55"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div
                        className="flex items-center gap-1 text-neutral-900 dark:text-amber-300"
                        aria-label={`${item.rating} out of 5 stars`}
                      >
                        {Array.from({ length: item.rating }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-3.5 w-3.5 fill-current"
                          />
                        ))}
                      </div>

                      <Quote className="h-4 w-4 text-neutral-300 dark:text-neutral-700" />
                    </div>

                    <p className="mt-4 text-sm leading-relaxed font-light tracking-wide text-neutral-700 dark:text-neutral-200">
                      “{item.quote}”
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-3 border-t border-neutral-200/80 pt-3.5 dark:border-white/10">
                    <img
                      src={item.avatar}
                      alt={item.avatarAlt}
                      className="h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-black/10 dark:ring-white/15"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-normal tracking-wide text-neutral-900 dark:text-white">
                        {item.guest}
                      </p>
                      <p className="truncate text-xs font-extralight text-neutral-500 dark:text-neutral-400">
                        {item.country} · {item.visitNote}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next review"
            className="absolute right-2 z-30 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-neutral-300/90 bg-white/90 text-neutral-900 shadow-lg backdrop-blur-md transition hover:scale-105 hover:bg-neutral-900 hover:text-white lg:right-6 dark:border-white/15 dark:bg-neutral-900/90 dark:text-white dark:hover:bg-white dark:hover:text-neutral-950"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Dots */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {reviews.map((review, i) => (
            <button
              key={review.id}
              type="button"
              onClick={() => {
                setDirection(i >= activeIndex ? 1 : -1);
                setActiveIndex(i);
              }}
              aria-label={`Show review ${i + 1}`}
              className={`h-2 cursor-pointer rounded-full transition-all ${
                i === activeIndex
                  ? "w-6 bg-neutral-900 dark:bg-white"
                  : "w-2 bg-neutral-300 hover:bg-neutral-400 dark:bg-white/25"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}