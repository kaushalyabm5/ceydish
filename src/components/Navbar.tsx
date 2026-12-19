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

  // Close dropdown on outside click or Escape
  useEffect(() => {
    if (!menuOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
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
      {/* Corner-originating theme wave expanding from the Theme button */}
      <AnimatePresence>
        {spread && (
          <motion.div
            key={`${spread.targetTheme}-${spread.x}-${spread.y}`}
            aria-hidden="true"
            initial={{
              clipPath: `circle(0px at ${spread.x}px ${spread.y}px)`,
              opacity: 0.92,
            }}
            animate={{
              clipPath: `circle(${spread.radius}px at ${spread.x}px ${spread.y}px)`,
              opacity: 0.92,
            }}
            exit={{ opacity: 0 }}
            transition={{
              clipPath: { duration: 0.56, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.28, ease: "easeOut" },
            }}
            className={`pointer-events-none fixed inset-0 z-40 ${
              spread.targetTheme === "dark" ? "bg-neutral-950" : "bg-[#f6f3ec]"
            }`}
          />
        )}
      </AnimatePresence>

      <header
        className={`fixed top-0 right-0 left-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "bg-white/20 backdrop-blur-xl dark:bg-black/30"
            : "bg-gradient-to-b from-black/45 to-transparent"
        }`}
      >
        <nav
          className={`mx-auto flex max-w-7xl items-center justify-between px-6 transition-all duration-300 ${
            scrolled ? "py-1.5" : "py-4"
          }`}
        >
          {/* Left: Logo Image */}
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
                  ? "h-6 brightness-0 dark:brightness-100"
                  : "h-9 drop-shadow-sm sm:h-11"
              }`}
            />
          </a>

          {/* Right: Pill Cluster (normal at top, compact on scroll) */}
          <div ref={menuRef} className="relative">
            <div
              className={`flex items-center rounded-full border backdrop-blur-xl transition-all duration-300 ${
                scrolled
                  ? "gap-0.5 border-white/25 bg-white/15 p-0.5 shadow-sm dark:border-white/15 dark:bg-black/35"
                  : "gap-1.5 border-white/30 bg-white/20 p-1 shadow-sm dark:border-white/15 dark:bg-black/35"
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
                    ? "h-7 w-7 text-neutral-900 hover:bg-white/30 dark:text-neutral-200 dark:hover:bg-white/10"
                    : "h-9 w-9 text-white hover:bg-white/20"
                }`}
              >
                {/* Subtle outward ring pulse from the button on click */}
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

              {/* Menu Toggle (≡ / X) */}
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label={menuOpen ? "Close Menu" : "Open Menu"}
                aria-expanded={menuOpen}
                className={`flex cursor-pointer items-center justify-center rounded-full transition-all duration-300 ${
                  scrolled
                    ? "h-7 w-7 text-neutral-900 hover:bg-white/30 dark:text-neutral-200 dark:hover:bg-white/10"
                    : "h-9 w-9 text-white hover:bg-white/20"
                }`}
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
              </button>

              {/* Book Button */}
              <a
                href="#booking"
                onClick={() => setMenuOpen(false)}
                className={`inline-flex items-center justify-center rounded-full bg-[#26362b] font-medium text-white transition-all duration-300 hover:bg-[#1d2a21] dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 ${
                  scrolled ? "h-7 px-3 text-[11px]" : "h-9 px-5 text-sm"
                }`}
              >
                Book
              </a>
            </div>

            {/* Floating Popover Nav Links */}
            {menuOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2.5 w-52 rounded-2xl border border-white/15 bg-[#26362b]/90 p-5 text-white shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-neutral-950/85"
              >
                <ul className="flex flex-col gap-3">
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        role="menuitem"
                        onClick={() => setMenuOpen(false)}
                        className="block text-sm font-normal tracking-wide text-white/95 transition hover:translate-x-0.5 hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 border-t border-white/15 pt-3">
                  <a
                    href="#privacy"
                    onClick={() => setMenuOpen(false)}
                    className="block text-xs text-white/55 transition hover:text-white/85"
                  >
                    Privacy Policies
                  </a>
                </div>
              </div>
            )}
          </div>
        </nav>
      </header>
    </>
  );
}