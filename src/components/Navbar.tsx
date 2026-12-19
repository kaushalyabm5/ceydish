"use client";

import { useEffect, useRef, useState } from "react";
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
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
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

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-md dark:bg-neutral-950/80"
          : "bg-gradient-to-b from-black/45 to-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Left: Logo */}
        <a
          href="#home"
          className={`text-xl font-light tracking-[0.22em] uppercase transition hover:opacity-80 sm:text-2xl ${
            scrolled
              ? "text-neutral-900 dark:text-white"
              : "text-white drop-shadow-sm"
          }`}
        >
          Ceydish
        </a>

        {/* Right: Pill Cluster (Theme + Menu + Book) & Floating Dropdown */}
        <div ref={menuRef} className="relative">
          <div className="flex items-center gap-1.5 rounded-full border border-black/10 bg-white/90 p-1 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-neutral-900/90">
            {/* Theme Toggle */}
            <button
              type="button"
              onClick={() =>
                setTheme(currentTheme === "dark" ? "light" : "dark")
              }
              aria-label="Toggle Theme"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-neutral-800 transition hover:bg-neutral-200/70 dark:text-neutral-200 dark:hover:bg-white/10"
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

            {/* Menu Toggle (≡ / X) */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close Menu" : "Open Menu"}
              aria-expanded={menuOpen}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-neutral-800 transition hover:bg-neutral-200/70 dark:text-neutral-200 dark:hover:bg-white/10"
            >
              {menuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>

            {/* Book Button */}
            <a
              href="#booking"
              onClick={() => setMenuOpen(false)}
              className="inline-flex h-9 items-center justify-center rounded-full bg-[#26362b] px-5 text-sm font-medium text-white transition hover:bg-[#1d2a21] dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
            >
              Book
            </a>
          </div>

          {/* Floating Popover Nav Links (matches reference card) */}
          {menuOpen && (
            <div
              role="menu"
              className="absolute right-0 mt-2.5 w-56 rounded-2xl border border-white/10 bg-[#26362b]/95 p-5 text-white shadow-xl backdrop-blur-xl dark:border-white/15 dark:bg-neutral-900/95"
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

              <div className="mt-6 border-t border-white/15 pt-3">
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
  );
}