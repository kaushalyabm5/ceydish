"use client";

import { Mail, Phone, MapPin } from "lucide-react";

const navLinks = [
  { label: "Our Story", href: "#our-story" },
  { label: "Experiences", href: "#experiences" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Book Now", href: "#booking" },
];

const socials = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 w-full overflow-hidden bg-neutral-950 pt-20 text-white">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 gap-12 pb-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand + Description + Socials */}
          <div className="lg:col-span-4">
            <h3 className="text-2xl font-light tracking-[0.22em] uppercase">
              Ceydish
            </h3>

            <p className="mt-4 max-w-xs text-xs leading-relaxed font-extralight tracking-wide text-neutral-400 sm:text-sm">
              A quiet sanctuary designed for unhurried mornings, tactile calm,
              and thoughtful hospitality along the coast.
            </p>

            {/* Social Media Icons */}
            <div className="mt-6 flex items-center gap-3">
              {socials.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-neutral-300 transition hover:border-white hover:bg-white hover:text-neutral-950"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <p className="text-[11px] font-normal tracking-[0.22em] text-neutral-500 uppercase">
              Explore
            </p>

            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs font-extralight tracking-wide text-neutral-300 transition hover:text-white sm:text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-normal tracking-[0.22em] text-neutral-500 uppercase">
              Contact
            </p>

            <ul className="mt-5 space-y-4 text-xs font-extralight tracking-wide text-neutral-300 sm:text-sm">
              <li>
                <a
                  href="tel:+94771234567"
                  className="flex items-start gap-3 transition hover:text-white"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-neutral-400" />
                  <span>+94 77 123 4567</span>
                </a>
              </li>

              <li>
                <a
                  href="mailto:stay@ceydish.com"
                  className="flex items-start gap-3 transition hover:text-white"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-neutral-400" />
                  <span>stay@ceydish.com</span>
                </a>
              </li>

              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-neutral-400" />
                <span>42 Coastal Sanctuary Road, Southern Coast, Sri Lanka</span>
              </li>
            </ul>
          </div>

          {/* Small Map */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-normal tracking-[0.22em] text-neutral-500 uppercase">
              Location
            </p>

            <div className="mt-5 h-40 w-full overflow-hidden rounded-2xl border border-white/15 bg-neutral-900">
              <iframe
                title="Ceydish Hotel Location Map"
                src="https://maps.google.com/maps?q=Galle%20Sri%20Lanka&t=&z=13&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full grayscale contrast-125 transition duration-500 hover:grayscale-0"
              />
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/10 py-6 text-xs font-extralight tracking-wide text-neutral-500 sm:flex-row sm:items-center">
          <p>© {year} Ceydish. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#privacy" className="transition hover:text-white">
              Privacy Policy
            </a>
            <a href="#terms" className="transition hover:text-white">
              Terms
            </a>
          </div>
        </div>
      </div>

      {/* Auto-Fitting Full-Width Static Brand Wordmark (Natural Proportions) */}
      <div
        aria-hidden="true"
        className="w-full border-t border-white/10 px-4 pt-4 pb-2 select-none sm:px-6"
      >
        <svg
          viewBox="0 0 1000 185"
          className="block h-auto w-full fill-white"
          role="presentation"
        >
          <text
            x="50%"
            y="165"
            textAnchor="middle"
            className="font-light tracking-[0.06em] uppercase"
            style={{ fontSize: "190px" }}
          >
            CEYDISH
          </text>
        </svg>
      </div>
    </footer>
  );
}