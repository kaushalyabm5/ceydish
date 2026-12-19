"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4, // වැඩි කරන තරමට ලිස්සලා යන ගතිය (slippery/butter feel) වැඩියි (1.2 - 1.8)
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // smooth luxury deceleration
      smoothWheel: true,
      wheelMultiplier: 0.9, // scroll speed එක ටිකක් control කරලා heavy/luxury feel එකක් දෙන්න
      touchMultiplier: 1.5,
    });

    let rafId: number;

    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}