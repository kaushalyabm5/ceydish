"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import logoImg from "@/assets/logo.webp";

interface PreloaderProps {
  /** Optional external loading state; defaults to dismissing after initial mount/load */
  done?: boolean;
  /** Minimum display duration in ms so the quiet luxury entrance feels intentional */
  minDuration?: number;
}

export default function Preloader({
  done = false,
  minDuration = 1100,
}: PreloaderProps) {
  const [minElapsed, setMinElapsed] = useState(false);
  const [windowLoaded, setWindowLoaded] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setMinElapsed(true), minDuration);
    return () => window.clearTimeout(timer);
  }, [minDuration]);

  useEffect(() => {
    if (document.readyState === "complete") {
      setWindowLoaded(true);
      return;
    }

    const handleLoad = () => setWindowLoaded(true);
    window.addEventListener("load", handleLoad, { once: true });
    return () => window.removeEventListener("load", handleLoad);
  }, []);

  useEffect(() => {
    if (!visible) return;

    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    const prevLenis = html.dataset.lenisPrevent;

    html.style.overflow = "hidden";
    html.dataset.lenisPrevent = "true";

    return () => {
      html.style.overflow = prevOverflow;
      if (prevLenis === undefined) {
        delete html.dataset.lenisPrevent;
      } else {
        html.dataset.lenisPrevent = prevLenis;
      }
    };
  }, [visible]);

  useEffect(() => {
    if ((done || windowLoaded) && minElapsed) {
      setVisible(false);
    }
  }, [done, windowLoaded, minElapsed]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="ceydish-preloader"
          aria-label="Loading Ceydish Ella"
          role="status"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white px-6 select-none"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <Image
              src={logoImg}
              alt="Ceydish Ella"
              priority
              placeholder="blur"
              className="h-24 w-auto object-contain sm:h-32 md:h-36"
            />

            {/* Gold hairline sweep bar underneath */}
            <div className="mt-8 h-[2px] w-48 overflow-hidden rounded-full bg-[#c6a45c]/20 sm:w-64">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{
                  repeat: Infinity,
                  duration: 1.35,
                  ease: [0.4, 0, 0.2, 1],
                }}
                className="h-full w-1/2 bg-gradient-to-r from-[#b48a3c] via-[#e2c275] to-[#b48a3c]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}