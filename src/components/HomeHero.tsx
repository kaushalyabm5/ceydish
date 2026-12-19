import Image from "next/image";
import { ArrowRight, CalendarCheck } from "lucide-react";
import heroBg from "@/assets/heroimg.png";
import heroMobileBg from "@/assets/hero-mobile.png";

export default function HomeHero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-end overflow-hidden px-6 pt-28 pb-12 sm:px-10 sm:pb-16 lg:px-16 lg:pb-20"
    >
      {/* Mobile Background Image (shown below md breakpoint) */}
      <Image
        src={heroMobileBg}
        alt="Ceydish hotel view"
        fill
        priority
        placeholder="blur"
        className="object-cover object-center md:hidden"
      />

      {/* Desktop / Tablet Background Image (shown at md breakpoint and up) */}
      <Image
        src={heroBg}
        alt="Ceydish hotel view"
        fill
        priority
        placeholder="blur"
        className="hidden object-cover object-center md:block"
      />

      {/* Subtle Rich Overlay (heavier at bottom-left for crisp readability) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/25 dark:from-black/90 dark:via-black/55 dark:to-black/40"
      />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="flex max-w-2xl flex-col items-start text-left">
          {/* Main Title - Thin & Editorial */}
          <h1 className="text-4xl leading-tight font-light tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-6xl">
            Quiet Luxury Where Every Stay Feels Unhurried
          </h1>

          {/* Description */}
          <p className="mt-4 max-w-lg text-sm leading-relaxed font-light text-neutral-200 sm:mt-5 sm:text-base">
            Wake up to calm mornings, sunlit suites, and attentive hospitality
            designed for restful getaways and effortless weekend stays.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex w-full flex-col gap-3 sm:mt-9 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#booking"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-medium text-neutral-950 shadow-sm transition hover:bg-neutral-200 sm:w-auto"
            >
              <CalendarCheck className="h-4 w-4" />
              Book Your Stay
            </a>

            <a
              href="#rooms"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 py-3 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/20 sm:w-auto"
            >
              Explore Rooms
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}