"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react";

interface ScrollToTopProps {
  /** Scroll distance (in px) before the button appears */
  threshold?: number;
}

export default function ScrollToTop({ threshold = 260 }: ScrollToTopProps) {
  const [visible, setVisible] = useState(false);
  const [progressPct, setProgressPct] = useState(0);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const updateScrollState = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      setVisible(scrollTop > threshold);

      if (docHeight > 0) {
        const pct = Math.min(100, Math.max(0, Math.round((scrollTop / docHeight) * 100)));
        setProgressPct(pct);
      } else {
        setProgressPct(0);
      }
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [threshold]);

  const scrollToTop = () => {
    const lenis = (
      window as unknown as {
        __lenis?: { scrollTo?: (target: number, opts?: { immediate?: boolean }) => void };
      }
    ).__lenis;

    if (lenis?.scrollTo) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // SVG circular progress ring geometry
  const size = 50;
  const strokeWidth = 1.75;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="scroll-to-top"
          initial={{ opacity: 0, y: 14, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.92 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed right-5 bottom-5 z-40 flex items-center gap-2 sm:right-7 sm:bottom-7"
        >
          {/* Subtle scroll percentage pill */}
          <span
            aria-hidden="true"
            className="hidden rounded-full border border-neutral-900/15 bg-white/85 px-2.5 py-1 font-mono text-[10px] tracking-wider text-neutral-700 shadow-sm backdrop-blur-md sm:inline-flex dark:border-white/15 dark:bg-black/85 dark:text-neutral-300"
          >
            {progressPct}%
          </span>

          {/* Circular Progress Ring + Arrow Button */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label={`Scroll to top (${progressPct}% scrolled)`}
            className="group relative flex h-[50px] w-[50px] cursor-pointer items-center justify-center rounded-full border border-neutral-900/10 bg-white/90 text-neutral-900 shadow-lg backdrop-blur-xl transition hover:scale-105 dark:border-white/15 dark:bg-black/90 dark:text-white"
          >
            <svg
              width={size}
              height={size}
              viewBox={`0 0 ${size} ${size}`}
              className="pointer-events-none absolute inset-0 -rotate-90"
              aria-hidden="true"
            >
              {/* Track */}
              <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke="currentColor"
                strokeWidth={strokeWidth}
                className="opacity-15"
              />
              {/* Active Gold/Theme Progress Arc */}
              <motion.circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke="#c6a45c"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeDasharray={circumference}
                style={{
                  pathLength: smoothProgress,
                }}
              />
            </svg>

            <ArrowUp className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}