import Image from "next/image";
import storyLeft from "@/assets/heroimg.png";
import storyRight from "@/assets/heroimg.png";

export default function OurStory() {
  return (
    <section
      id="our-story"
      className="w-full bg-[white] px-6 pt-10 pb-5 text-neutral-900 transition-colors duration-300 sm:px-10 lg:px-16 dark:bg-neutral-950 dark:text-neutral-100"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Left Image */}
        <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl lg:col-span-3">
          <Image
            src={storyLeft}
            alt="Architectural detail and warm stone at Ceydish"
            fill
            placeholder="blur"
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>

        {/* Center: Story Content (Poppins only) */}
        <div className="flex flex-col items-center px-2 text-center lg:col-span-6 lg:px-8">
          <span className="text-xs font-normal tracking-[0.22em] text-neutral-500 uppercase dark:text-neutral-400">
            Our Story
          </span>

          <h2 className="mt-4 max-w-xl text-3xl leading-[1.15] font-light tracking-tight text-[#2b2620] sm:text-4xl lg:text-5xl dark:text-white">
            Crafted with care,
            <br />
            designed with intent.
          </h2>

          <p className="mt-6 max-w-md text-xs leading-relaxed font-extralight tracking-wide text-neutral-600 sm:mt-7 sm:text-sm dark:text-neutral-300">
            Ceydish was envisioned with a deep respect for architecture, light,
            and the lives lived within it. Every suite is layered with natural
            textures, calm tones, and considered details—balancing refinement
            and comfort to form a quiet sanctuary.
          </p>
        </div>

        {/* Right Image */}
        <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl lg:col-span-3">
          <Image
            src={storyRight}
            alt="Poolside terrace and coastal view at Ceydish"
            fill
            placeholder="blur"
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>
      </div>
    </section>
  );
}