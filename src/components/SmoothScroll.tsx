"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let lenis: Lenis | null = null;
    let rafId = 0;

    const enableLenis = () => {
      if (lenis || !desktopQuery.matches || reducedMotionQuery.matches) return;

      lenis = new Lenis({
        duration: 1.15,
        smoothWheel: true,
      });

      const raf = (time: number) => {
        lenis?.raf(time);
        rafId = requestAnimationFrame(raf);
      };

      rafId = requestAnimationFrame(raf);
    };

    const disableLenis = () => {
      if (rafId) cancelAnimationFrame(rafId);
      lenis?.destroy();
      lenis = null;
    };

    const handleChange = () => {
      disableLenis();
      enableLenis();
    };

    enableLenis();

    desktopQuery.addEventListener("change", handleChange);
    reducedMotionQuery.addEventListener("change", handleChange);

    return () => {
      disableLenis();
      desktopQuery.removeEventListener("change", handleChange);
      reducedMotionQuery.removeEventListener("change", handleChange);
    };
  }, []);

  return <>{children}</>;
}