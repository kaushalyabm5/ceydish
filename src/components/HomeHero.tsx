import Image from "next/image";
import { ArrowRight, CalendarCheck } from "lucide-react";
import heroBg from "@/assets/heroimg.png";
import heroMobileBg from "@/assets/hero-mobile.png";

export default function HomeHero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-6 py-24"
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

      {/* Subtle Rich Overlay for Text Contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-black/65 dark:from-black/60 dark:via-black/50 dark:to-black/80"
      />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        {/* Main Title - Thin & Editorial */}
        <h1 className="text-4xl font-light leading-tight tracking-tight text-white drop-shadow-sm sm:text-5xl md:text-6xl">
          Quiet Luxury Where Every Stay Feels Unhurried
        </h1>

        {/* Description */}
        <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-neutral-200 drop-shadow-sm sm:text-lg">
          Wake up to calm mornings, sunlit suites, and attentive hospitality
          designed for restful getaways and effortless weekend stays.
        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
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
    </section>
  );
}