"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Sparkles, X, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { label: "OUR TALENTS", href: "#creators" },
  { label: "BRANDS LIST", href: "#brands" },
  { label: "SERVICES", href: "#services" },
  { label: "GET REPRESENTED", href: "#apply" },
  { label: "REVIEWS", href: "#reviews" },
  { label: "CONTACT", href: "#contact" }
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Announcement Bar */}
      <div className="border-b border-violet-500/20 bg-[#050712]/95 px-4 py-2 text-[11px] sm:text-xs backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-slate-300">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-violet-400" />
            <span>
              <span className="font-semibold text-white">Exclusive Representation:</span>{" "}
              45+ Vetted Tech, AI Tools &amp; SaaS Creators •{" "}
              <span className="text-violet-300">mpmedia.in</span>
            </span>
          </div>
          <div className="hidden items-center gap-4 sm:flex">
            <a
              href="#creators"
              className="text-slate-300 underline decoration-violet-500/40 underline-offset-4 transition hover:text-white"
            >
              Filter Talent Roster
            </a>
            <span className="text-slate-600">|</span>
            <a
              href="#apply"
              className="font-medium text-violet-300 transition hover:text-violet-200"
            >
              Partner: <span className="text-cyan-300">AI &amp; SaaS Brands</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className="border-b border-white/10 bg-[#060919]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-2.5">
            <div className="relative h-10 w-10 overflow-hidden rounded-xl bg-white p-0.5 shadow-lg shadow-violet-600/25 ring-1 ring-violet-400/35 transition-transform duration-300 group-hover:scale-105">
              <img
                src="/mp-media-logo.jpg"
                alt="MP Media Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-lg font-bold tracking-tight text-white">
                MP <span className="gradient-text">Media</span>
              </span>
              <span className="text-[10px] font-medium tracking-widest text-slate-400 uppercase">
                Tech &amp; AI Agency
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-semibold tracking-wider text-slate-300 transition hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="#apply"
              className="btn-primary-gradient inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold tracking-wider text-white transition-all duration-300 hover:-translate-y-0.5"
            >
              GET IN TOUCH
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 transition hover:bg-white/10 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-white/10 bg-[#070b1a]/98 px-4 py-5 lg:hidden">
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-xs font-semibold tracking-wider text-slate-200 transition hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-2 flex flex-col gap-2.5 border-t border-white/10 pt-4">
                <a
                  href="#apply"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary-gradient inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-bold tracking-wider text-white"
                >
                  GET IN TOUCH
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
