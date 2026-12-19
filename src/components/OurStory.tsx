"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Layers, VolumeX, Waves } from "lucide-react";
import storyLeft from "@/assets/heroimg.png";

const pillars = [
  {
    icon: VolumeX,
    title: "Quiet",
    subtitle: "Acoustic Privacy",
    detail: "Thick walls, hushed courtyards, and zero visual noise.",
  },
  {
    icon: Layers,
    title: "Raw",
    subtitle: "Local Materials",
    detail: "Unsealed stone, lime plaster, and timber that age with grace.",
  },
  {
    icon: Waves,
    title: "Slow",
    subtitle: "Coastal Rhythm",
    detail: "Unrushed mornings shaped by ocean breeze and natural light.",
  },
];

export default function OurStory() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Left image parallax
  const leftPlateY = useTransform(scrollYProgress, [0, 1], [32, -32]);

  // Image reveal animation as it enters the viewport (bottom-to-top clip + gentle scale)
  const imageClip = useTransform(
    scrollYProgress,
    [0.04, 0.34],
    ["inset(22% 0% 0% 0% round 2rem)", "inset(0% 0% 0% 0% round 2rem)"]
  );
  const imageOpacity = useTransform(scrollYProgress, [0.04, 0.28], [0, 1]);
  const imageScale = useTransform(scrollYProgress, [0.04, 0.42], [1.1, 1]);

  // Scroll-scrubbed bottom-to-top text reveals (masked)
  const titleY = useTransform(scrollYProgress, [0.05, 0.28], ["115%", "0%"]);
  const titleOpacity = useTransform(scrollYProgress, [0.05, 0.25], [0, 1]);

  const h3Line1Y = useTransform(scrollYProgress, [0.14, 0.36], ["115%", "0%"]);
  const h3Line1Opacity = useTransform(scrollYProgress, [0.14, 0.34], [0, 1]);

  const h3Line2Y = useTransform(scrollYProgress, [0.19, 0.41], ["115%", "0%"]);
  const h3Line2Opacity = useTransform(scrollYProgress, [0.19, 0.39], [0, 1]);

  const descY = useTransform(scrollYProgress, [0.24, 0.48], ["115%", "0%"]);
  const descOpacity = useTransform(scrollYProgress, [0.24, 0.46], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="our-story"
      className="relative z-10 min-h-screen w-full bg-white px-6 pt-24 pb-20 text-neutral-900 transition-colors duration-300 sm:px-10 sm:pt-32 lg:px-16 lg:pt-20 dark:bg-black dark:text-neutral-100"
    >
      {/* Smooth curved top divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-9 left-0 w-full overflow-hidden leading-none sm:-top-14 lg:-top-20"
      >
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="block h-[38px] w-full fill-white transition-colors duration-300 sm:h-[58px] lg:h-[82px] dark:fill-black"
        >
          <path d="M0,45 C320,10 520,115 760,70 S1200,15 1440,65 L1440,120 L0,120 Z" />
        </svg>
      </div>

      <div className="mx-auto max-w-7xl">
        {/* Centered Main Section Title */}
        <div className="mb-14 overflow-hidden text-center sm:mb-16">
          <motion.h2
            style={{ y: titleY, opacity: titleOpacity }}
            className="text-4xl font-light tracking-tight text-[#2b2620] will-change-transform sm:text-5xl lg:text-6xl dark:text-white"
          >
            Our Story
          </motion.h2>
        </div>

        {/* Asymmetric Architectural Layout */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-28">
          {/* Left Tall Rounded Plate */}
          <motion.div
            style={{ y: leftPlateY }}
            className="group relative will-change-transform lg:col-span-5"
          >
            <motion.div
              style={{ clipPath: imageClip, opacity: imageOpacity }}
              className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] bg-neutral-100 will-change-[clip-path,opacity] dark:bg-neutral-900"
            >
              <motion.div
                style={{ scale: imageScale }}
                className="relative h-full w-full will-change-transform"
              >
                <Image
                  src={storyLeft}
                  alt="Architectural detail and warm stone at Ceydish"
                  fill
                  placeholder="blur"
                  className="object-cover object-center"
                />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Column: Editorial Copy + Pillars */}
          <div className="flex flex-col justify-center lg:col-span-7 lg:pl-8">
            <div className="max-w-xl">
              <h3 className="text-2xl leading-[1.18] font-light tracking-tight text-[black] sm:text-4xl lg:text-[2rem] dark:text-white">
                <span className="block overflow-hidden">
                  <motion.span
                    style={{ y: h3Line1Y, opacity: h3Line1Opacity }}
                    className="block will-change-transform"
                  >
                    Crafted with care,
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    style={{ y: h3Line2Y, opacity: h3Line2Opacity }}
                    className="block text-black will-change-transform dark:text-neutral-400"
                  >
                    designed with intent.
                  </motion.span>
                </span>
              </h3>

              <div className="mt-6 max-w-lg overflow-hidden">
                <motion.p
                  style={{ y: descY, opacity: descOpacity }}
                  className="text-sm leading-relaxed font-light text-neutral-600 will-change-transform sm:text-base dark:text-neutral-300"
                >
                  Ceydish was envisioned with a deep respect for architecture,
                  light, and the lives lived within it. Every suite is layered
                  with natural textures, calm tones, and considered
                  details—balancing refinement and comfort to form a quiet
                  sanctuary.
                </motion.p>
              </div>

              {/* Editorial List (no boxes/cards, with icons, no scroll animation) */}
              <div className="mt-9 border-t border-neutral-900/10 dark:border-white/10">
                {pillars.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-4 border-b border-neutral-900/10 py-4 dark:border-white/10"
                    >
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-neutral-900/10 text-[#2b2620] dark:border-white/15 dark:text-neutral-200">
                        <Icon className="h-4 w-4 stroke-[1.5]" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                          <span className="text-base font-normal text-[#2b2620] dark:text-white">
                            {item.title}
                          </span>
                          <span className="text-[11px] tracking-[0.18em] text-neutral-500 uppercase dark:text-neutral-400">
                            {item.subtitle}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed font-light text-neutral-600 sm:text-sm dark:text-neutral-400">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}