"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Menu, Moon, Sun, X } from "lucide-react";

const navLinks = [
  { label: "Our Story", href: "#our-story" },
  { label: "Facilities", href: "#facilities" },
  { label: "Experiences", href: "#experiences" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock background scrolling when full-screen mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const currentTheme = resolvedTheme || theme;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "bg-white/80 backdrop-blur-md dark:bg-neutral-950/80"
            : "bg-gradient-to-b from-black/50 to-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          {/* Left: Logo */}
          <a
            href="#home"
            className={`text-xl font-medium tracking-wide transition hover:opacity-80 ${
              scrolled
                ? "text-neutral-900 dark:text-white"
                : "text-white drop-shadow-sm"
            }`}
          >
            Ceydish
          </a>

          {/* Center: Desktop Nav Links */}
          <ul className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`text-sm font-normal tracking-wide transition ${
                    scrolled
                      ? "text-neutral-700 hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white"
                      : "text-white/90 hover:text-white drop-shadow-sm"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right: Theme Toggle & Book Now */}
          <div className="flex items-center gap-3">
            <button
              onClick={() =>
                setTheme(currentTheme === "dark" ? "light" : "dark")
              }
              aria-label="Toggle Theme"
              className={`flex cursor-pointer h-9 w-9 items-center justify-center rounded-full border backdrop-blur-sm transition ${
                scrolled
                  ? "border-neutral-300/80 bg-white/60 text-neutral-800 hover:bg-neutral-100 dark:border-white/15 dark:bg-white/5 dark:text-neutral-200 dark:hover:bg-white/10"
                  : "border-white/30 bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              {mounted ? (
                currentTheme === "dark" ? (
                  <Sun className="h-4 w-4 text-amber-400" />
                ) : (
                  <Moon className="h-4 w-4" />
                )
              ) : (
                <span className="h-4 w-4" />
              )}
            </button>

            <a
              href="#booking"
              className={`hidden rounded-full px-5 py-2 text-sm font-medium transition sm:inline-flex ${
                scrolled
                  ? "bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
                  : "bg-white text-neutral-950 shadow-sm hover:bg-neutral-200"
              }`}
            >
              Book Now
            </a>

            {/* Mobile Menu Open Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open Menu"
              className={`flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-sm transition lg:hidden ${
                scrolled
                  ? "border-neutral-300/80 bg-white/60 text-neutral-800 hover:bg-neutral-100 dark:border-white/15 dark:bg-white/5 dark:text-neutral-200 dark:hover:bg-white/10"
                  : "border-white/30 bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </nav>
      </header>

      {/* Full-Screen Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[60] flex flex-col justify-between bg-white/95 px-6 py-4 backdrop-blur-xl lg:hidden dark:bg-neutral-950/95">
          {/* Top: Logo & Close Button */}
          <div className="flex items-center justify-between">
            <a
              href="#home"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xl font-medium tracking-wide text-neutral-900 dark:text-white"
            >
              Ceydish
            </a>

            <button
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close Menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-300/80 text-neutral-800 transition hover:bg-neutral-100 dark:border-white/15 dark:text-neutral-200 dark:hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Center: Big Navigation Links */}
          <ul className="flex flex-col items-center justify-center gap-7 text-center">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-3xl font-light tracking-tight text-neutral-900 transition hover:opacity-60 dark:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Bottom: Book Now Button */}
          <div className="pb-4">
            <a
              href="#booking"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex w-full items-center justify-center rounded-full bg-neutral-900 px-6 py-4 text-base font-medium text-white transition hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
            >
              Book Now
            </a>
          </div>
        </div>
      )}
    </>
  );
}