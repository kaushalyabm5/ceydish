"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import logo from "@/assets/logo.webp";

const navLinks = [
  { label: "Our Story", href: "#our-story" },
  { label: "Facilities", href: "#facilities" },
  { label: "Experiences", href: "#experiences" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
];

type OriginPoint = {
  x: number;
  y: number;
  radius: number;
  targetTheme: "light" | "dark";
};

export default function Navbar() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [spread, setSpread] = useState<OriginPoint | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const themeBtnRef = useRef<HTMLButtonElement>(null);
  const timeoutsRef = useRef<number[]>([]);

  useEffect(() => {
    setMounted(true);

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  // Close desktop dropdown on outside click or Escape
  useEffect(() => {
    if (!menuOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (window.innerWidth < 768) return;
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  // Lock page scroll (including Lenis) when full-screen mobile menu is open
  useEffect(() => {
    if (!menuOpen) return;

    const checkMobile = () => window.innerWidth < 768;
    if (!checkMobile()) return;

    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevLenis = html.dataset.lenisPrevent;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    html.dataset.lenisPrevent = "true";

    const lenis = (
      window as unknown as {
        __lenis?: { stop?: () => void; start?: () => void };
      }
    ).__lenis;
    lenis?.stop?.();

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      if (prevLenis === undefined) {
        delete html.dataset.lenisPrevent;
      } else {
        html.dataset.lenisPrevent = prevLenis;
      }
      lenis?.start?.();
    };
  }, [menuOpen]);

  const currentTheme = resolvedTheme || theme;
  const isDark = currentTheme === "dark";

  const handleThemeToggle = () => {
    const nextTheme: "light" | "dark" = isDark ? "light" : "dark";
    const btn = themeBtnRef.current;

    const rect = btn?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 40;
    const y = rect ? rect.top + rect.height / 2 : 28;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    timeoutsRef.current = [];

    setSpread({ x, y, radius, targetTheme: nextTheme });

    // Swap theme right as the wave reaches across the viewport
    const tSwap = window.setTimeout(() => {
      setTheme(nextTheme);
    }, 280);

    const tClear = window.setTimeout(() => {
      setSpread(null);
    }, 760);

    timeoutsRef.current.push(tSwap, tClear);
  };

  return (
    <>
      {/* Corner-originating theme wave expanding from the Theme button (desktop & mobile) */}
      <AnimatePresence>
        {spread && (
          <motion.div
            key={`${spread.targetTheme}-${spread.x}-${spread.y}`}
            aria-hidden="true"
            initial={{
              clipPath: `circle(0px at ${spread.x}px ${spread.y}px)`,
              opacity: 0.95,
            }}
            animate={{
              clipPath: `circle(${spread.radius}px at ${spread.x}px ${spread.y}px)`,
              opacity: 0.95,
            }}
            exit={{ opacity: 0 }}
            transition={{
              clipPath: { duration: 0.56, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.28, ease: "easeOut" },
            }}
            className={`pointer-events-none fixed inset-0 z-[60] ${
              spread.targetTheme === "dark" ? "bg-black" : "bg-white"
            }`}
          />
        )}
      </AnimatePresence>

      <header
        className={`fixed top-0 right-0 left-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "bg-white/75 backdrop-blur-xl dark:bg-black/75"
            : "bg-gradient-to-b from-black/45 to-transparent"
        }`}
      >
        <nav
          className={`mx-auto flex max-w-7xl items-center justify-between px-6 transition-all duration-300 ${
            scrolled ? "py-1.5" : "py-4"
          }`}
        >
          {/* Left: Logo Image (inverts/adapts cleanly with theme) */}
          <a
            href="#home"
            aria-label="Ceydish Home"
            className="inline-flex items-center transition-all duration-300 hover:opacity-80"
          >
            <Image
              src={logo}
              alt="Ceydish logo"
              priority
              className={`w-auto object-contain transition-all duration-300 ${
                scrolled
                  ? "h-6 brightness-0 dark:brightness-0 dark:invert"
                  : "h-9 drop-shadow-sm sm:h-11"
              }`}
            />
          </a>

          {/* Right: Pill Cluster (desktop & mobile) */}
          <div ref={menuRef} className="relative">
            <div
              className={`flex items-center rounded-full border backdrop-blur-xl transition-all duration-300 ${
                scrolled
                  ? "gap-0.5 border-neutral-900/15 bg-white/80 p-0.5 shadow-sm dark:border-white/15 dark:bg-black/80"
                  : "gap-1.5 border-white/30 bg-white/20 p-1 shadow-sm dark:border-white/15 dark:bg-black/40"
              }`}
            >
              {/* Theme Toggle */}
              <button
                ref={themeBtnRef}
                type="button"
                onClick={handleThemeToggle}
                aria-label="Toggle Theme"
                className={`relative flex cursor-pointer items-center justify-center overflow-hidden rounded-full transition-all duration-300 ${
                  scrolled
                    ? "h-7 w-7 text-neutral-900 hover:bg-black/5 dark:text-white dark:hover:bg-white/10"
                    : "h-9 w-9 text-white hover:bg-white/20"
                }`}
              >
                <AnimatePresence>
                  {spread && (
                    <motion.span
                      key="ring"
                      aria-hidden="true"
                      initial={{ scale: 0.6, opacity: 0.85 }}
                      animate={{ scale: 2.2, opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                      className="pointer-events-none absolute inset-0 rounded-full border border-current"
                    />
                  )}
                </AnimatePresence>

                {mounted && (
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={isDark ? "sun" : "moon"}
                      initial={{ rotate: -45, scale: 0.75, opacity: 0 }}
                      animate={{ rotate: 0, scale: 1, opacity: 1 }}
                      exit={{ rotate: 45, scale: 0.75, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="flex items-center justify-center"
                    >
                      {isDark ? (
                        <Sun
                          className={`text-amber-400 transition-all duration-300 ${
                            scrolled ? "h-3 w-3" : "h-4 w-4"
                          }`}
                        />
                      ) : (
                        <Moon
                          className={`transition-all duration-300 ${
                            scrolled ? "h-3 w-3" : "h-4 w-4"
                          }`}
                        />
                      )}
                    </motion.span>
                  </AnimatePresence>
                )}
              </button>

              {/* Animated Menu Toggle (≡ / X) */}
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label={menuOpen ? "Close Menu" : "Open Menu"}
                aria-expanded={menuOpen}
                className={`flex cursor-pointer items-center justify-center rounded-full transition-all duration-300 ${
                  scrolled
                    ? "h-7 w-7 text-neutral-900 hover:bg-black/5 dark:text-white dark:hover:bg-white/10"
                    : "h-9 w-9 text-white hover:bg-white/20"
                }`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={menuOpen ? "close" : "open"}
                    initial={{ rotate: -90, scale: 0.75, opacity: 0 }}
                    animate={{ rotate: 0, scale: 1, opacity: 1 }}
                    exit={{ rotate: 90, scale: 0.75, opacity: 0 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-center justify-center"
                  >
                    {menuOpen ? (
                      <X
                        className={`transition-all duration-300 ${
                          scrolled ? "h-3 w-3" : "h-4 w-4"
                        }`}
                      />
                    ) : (
                      <Menu
                        className={`transition-all duration-300 ${
                          scrolled ? "h-3 w-3" : "h-4 w-4"
                        }`}
                      />
                    )}
                  </motion.span>
                </AnimatePresence>
              </button>

              {/* Book Button */}
              <a
                href="#booking"
                onClick={() => setMenuOpen(false)}
                className={`inline-flex items-center justify-center rounded-full bg-black font-medium text-white transition-all duration-300 hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 ${
                  scrolled ? "h-7 px-3 text-[11px]" : "h-9 px-5 text-sm"
                }`}
              >
                Book
              </a>
            </div>

            {/* Desktop Floating Popover Nav Links (md+) */}
            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  key="nav-popover-desktop"
                  role="menu"
                  initial={{ opacity: 0, y: -10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: "top right" }}
                  className="absolute right-0 mt-2.5 hidden w-56 rounded-2xl border border-neutral-200 bg-white/95 p-5 text-black shadow-xl backdrop-blur-xl will-change-transform md:block dark:border-white/15 dark:bg-black/95 dark:text-white"
                >
                  <ul className="flex flex-col gap-3">
                    {navLinks.map((link, i) => (
                      <motion.li
                        key={link.href}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -6 }}
                        transition={{
                          duration: 0.24,
                          delay: i * 0.035,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <a
                          href={link.href}
                          role="menuitem"
                          onClick={() => setMenuOpen(false)}
                          className="block text-sm font-normal tracking-wide text-black/90 transition hover:translate-x-1 hover:text-black dark:text-white/90 dark:hover:text-white"
                        >
                          {link.label}
                        </a>
                      </motion.li>
                    ))}
                  </ul>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22, delay: 0.16 }}
                    className="mt-5 border-t border-black/10 pt-3.5 dark:border-white/15"
                  >
                    <p className="text-[11px] font-normal tracking-[0.18em] text-neutral-500 uppercase dark:text-neutral-400">
                      Ceydish, Sri Lanka
                    </p>
                    <p className="mt-1 text-xs font-extralight text-neutral-700 dark:text-neutral-300">
                      Open daily · 6:30 AM – 9:30 PM
                    </p>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>
      </header>

      {/* Mobile Full-Screen Menu (< md) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-fullscreen-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-white px-6 pt-24 pb-10 text-black md:hidden dark:bg-black dark:text-white"
          >
            {/* Top Bar inside Mobile Full-Screen Menu */}
            <div className="absolute top-4 right-6 left-6 flex items-center justify-between">
              <a
                href="#home"
                aria-label="Ceydish Home"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center"
              >
                <Image
                  src={logo}
                  alt="Ceydish logo"
                  priority
                  className="h-9 w-auto object-contain brightness-0 dark:invert"
                />
              </a>

              <div className="flex items-center gap-1.5 rounded-full border border-black/15 bg-black/5 p-1 dark:border-white/15 dark:bg-white/10">
                <button
                  type="button"
                  onClick={handleThemeToggle}
                  aria-label="Toggle Theme"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-black transition hover:bg-black/10 dark:text-white dark:hover:bg-white/15"
                >
                  {mounted &&
                    (isDark ? (
                      <Sun className="h-4 w-4 text-amber-400" />
                    ) : (
                      <Moon className="h-4 w-4" />
                    ))}
                </button>

                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close Menu"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-black transition hover:bg-black/10 dark:text-white dark:hover:bg-white/15"
                >
                  <X className="h-4 w-4" />
                </button>

                <a
                  href="#booking"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex h-9 items-center justify-center rounded-full bg-black px-5 text-sm font-medium text-white transition hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
                >
                  Book
                </a>
              </div>
            </div>

            {/* Centered Large Nav Links */}
            <nav className="my-auto flex flex-col items-center justify-center gap-5 text-center">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{
                    duration: 0.36,
                    delay: 0.06 + i * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="text-3xl font-light tracking-tight text-black transition hover:opacity-60 sm:text-4xl dark:text-white"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            {/* Bottom Info */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, delay: 0.32 }}
              className="border-t border-black/10 pt-5 text-center dark:border-white/15"
            >
              <p className="text-[11px] font-normal tracking-[0.22em] text-neutral-500 uppercase dark:text-neutral-400">
                Ceydish, Sri Lanka
              </p>
              <p className="mt-1 text-xs font-extralight text-neutral-700 dark:text-neutral-300">
                Open daily · 6:30 AM – 9:30 PM
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}