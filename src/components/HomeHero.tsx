"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, CalendarCheck } from "lucide-react";
import heroBg from "@/assets/heroimg.png";
import heroMobileBg from "@/assets/hero-mobile.png";

export default function HomeHero() {
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Title Part 1: moves LEFT + UP
  const line1X = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const line1Y = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const line1Opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // Title Part 2: moves RIGHT + UP
  const line2X = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const line2Y = useTransform(scrollYProgress, [0, 1], [0, -35]);
  const line2Opacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  // Description: drifts slightly LEFT + fades faster
  const descX = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const descY = useTransform(scrollYProgress, [0, 1], [0, 35]);
  const descOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Button 1: slides LEFT
  const btn1X = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const btn1Opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Button 2: slides RIGHT
  const btn2X = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const btn2Opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Background stays fixed with subtle zoom
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative flex min-h-screen w-full items-end overflow-x-clip px-6 pt-28 pb-12 sm:px-10 sm:pb-16 lg:px-16 lg:pb-20"
    >
      {/* Fixed Background Image Layer */}
      <div className="fixed inset-0 z-0 overflow-hidden">
        <motion.div
          style={{ scale: bgScale }}
          className="relative h-full w-full will-change-transform"
        >
          <Image
            src={heroMobileBg}
            alt="Ceydish hotel view"
            fill
            priority
            placeholder="blur"
            className="object-cover object-center md:hidden"
          />

          <Image
            src={heroBg}
            alt="Ceydish hotel view"
            fill
            priority
            placeholder="blur"
            className="hidden object-cover object-center md:block"
          />
        </motion.div>

        {/* Fixed dark overlay regardless of theme */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/40"
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl pb-5">
        <div className="flex max-w-2xl flex-col items-start text-left">
          {/* Split Title: each line moves in opposite directions on scroll */}
          <h1 className="text-4xl leading-tight font-extralight tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-6xl">
            <motion.span
              style={{ x: line1X, y: line1Y, opacity: line1Opacity }}
              className="block will-change-transform"
            >
              Quiet Luxury
            </motion.span>
            <motion.span
              style={{ x: line2X, y: line2Y, opacity: line2Opacity }}
              className="block will-change-transform"
            >
              Where Every Stay Feels Unhurried
            </motion.span>
          </h1>

          {/* Description */}
          <motion.p
            style={{ x: descX, y: descY, opacity: descOpacity }}
            className="mt-4 max-w-lg text-sm leading-relaxed font-extralight text-neutral-200 will-change-transform sm:mt-5 sm:text-base"
          >
            Wake up to calm mornings, sunlit suites, and attentive hospitality
            designed for restful getaways and effortless weekend stays.
          </motion.p>

          {/* Action Buttons: split apart horizontally on scroll */}
          <div className="mt-8 flex w-full flex-col gap-3 sm:mt-9 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
            <motion.a
              href="#booking"
              style={{ x: btn1X, opacity: btn1Opacity }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-[.8rem] font-light text-black shadow-sm transition-colors hover:bg-neutral-200 will-change-transform sm:w-auto"
            >
              <CalendarCheck className="h-4 w-4" />
              Book Your Stay
            </motion.a>

            <motion.a
              href="#facilities"
              style={{ x: btn2X, opacity: btn2Opacity }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/20 px-7 py-3 text-[.8rem] font-light text-white shadow-sm backdrop-blur-xl transition-colors hover:bg-white/30 will-change-transform sm:w-auto"
            >
              Our Facilities
              <ArrowRight className="h-4 w-4" />
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}