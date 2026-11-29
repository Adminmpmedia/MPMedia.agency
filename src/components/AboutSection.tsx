"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Sparkles, Youtube, Instagram, RefreshCw } from "lucide-react";

const HIGHLIGHTS = [
  "YouTube tech deep-dives, tutorials & dedicated SaaS integrations",
  "High-retention Instagram Reels crafted for AI tools & app launches",
  "ROI-first campaign strategy, creator briefing & conversion tracking",
  "45+ verified creators across AI, developer tooling, cloud & no-code"
];

const DECK_CARDS = [
  {
    id: "engine",
    theme:
      "border-violet-300/40 bg-gradient-to-br from-[#6d28d9] via-[#5b21b6] to-[#1e1b4b] shadow-[0_24px_60px_-10px_rgba(109,40,217,0.75)]",
    badge: "Campaign Live",
    rightMetric: "+184% CTR",
    title: "MP Media Engine",
    subtitle: "Synchronized YouTube & Instagram launches for AI & SaaS products.",
    footLeft: "Creator Match",
    footRight: "98.4% Fit",
    progressWidth: "w-11/12",
    barGradient: "from-indigo-300 via-violet-200 to-white"
  },
  {
    id: "ai-tools",
    theme:
      "border-fuchsia-300/35 bg-gradient-to-br from-[#be185d] via-[#7e22ce] to-[#3b0764] shadow-[0_24px_60px_-10px_rgba(190,24,93,0.65)]",
    badge: "AI TOOLS",
    rightMetric: "★ High Intent",
    title: "4.2x ROAS",
    subtitle: "Avg. SaaS trial lift from dedicated AI workflow & gadget breakdowns.",
    footLeft: "Trial Conversion",
    footRight: "4.2x Lift",
    progressWidth: "w-4/5",
    barGradient: "from-pink-200 via-fuchsia-200 to-white"
  },
  {
    id: "reach",
    theme:
      "border-indigo-300/40 bg-gradient-to-br from-[#2563eb] via-[#3730a3] to-[#0f172a] shadow-[0_24px_60px_-10px_rgba(37,99,235,0.65)]",
    badge: "GLOBAL REACH",
    rightMetric: "LIVE 24/7",
    title: "10M+ Reach",
    subtitle: "Monthly tech, AI & gadget impressions across Instagram & YouTube.",
    footLeft: "Active Roster",
    footRight: "45+ Creators",
    progressWidth: "w-10/12",
    barGradient: "from-sky-200 via-indigo-200 to-white"
  }
];

function getSlot(index: number, activeIndex: number): "front" | "left" | "right" {
  const rel = (index - activeIndex + DECK_CARDS.length) % DECK_CARDS.length;
  if (rel === 0) return "front";
  if (rel === 1) return "right";
  return "left";
}

export default function AboutSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % DECK_CARDS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section id="about" className="perspective-scene relative py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel relative overflow-hidden rounded-3xl p-7 sm:p-11 lg:p-14">
          <div className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-violet-600/15 blur-[95px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-indigo-600/15 blur-[95px]" />

          <div className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-500/10 px-3.5 py-1 text-[11px] font-bold tracking-widest text-violet-300 uppercase">
                <Sparkles className="h-3 w-3 text-violet-300" />
                CREATOR NETWORK &amp; PLATFORM
              </div>

              <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
                Empowering Tech Creators &amp; Leading SaaS Brands
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                MP Media bridges ambitious software companies with trusted voices in the
                tech ecosystem. We handle creator matchmaking, creative scripting,
                deliverable QA, and attribution reporting so your product reaches real
                builders, founders, and early adopters.
              </p>

              <ul className="mt-7 space-y-3.5">
                {HIGHLIGHTS.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-slate-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/15 px-5 py-2.5 text-xs font-bold tracking-wider text-violet-200 transition hover:bg-violet-500/25"
                >
                  EXPLORE SERVICES
                </a>
                <a
                  href="#apply"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-bold tracking-wider text-white transition hover:bg-white/10"
                >
                  BOOK A CAMPAIGN
                </a>
              </div>
            </div>

            {/* Right Interactive 3D Swapping Card Deck (Crisp HD Surfaces) */}
            <div
              className="relative flex flex-col items-center justify-center lg:col-span-6"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <div className="swap-deck-stage relative flex h-[320px] w-full items-center justify-center">
                {DECK_CARDS.map((card, idx) => {
                  const slot = getSlot(idx, activeIndex);
                  return (
                    <div
                      key={card.id}
                      data-slot={slot}
                      onClick={() => setActiveIndex(idx)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") setActiveIndex(idx);
                      }}
                      className={`swap-card w-60 rounded-3xl border p-6 sm:w-72 ${card.theme}`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">
                          {card.badge}
                        </span>
                        <span className="text-xs font-bold text-emerald-300">
                          {card.rightMetric}
                        </span>
                      </div>

                      <div className="mt-5 font-display text-2xl font-extrabold text-white">
                        {card.title}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-white/90">
                        {card.subtitle}
                      </p>

                      <div className="mt-5 space-y-2 rounded-2xl border border-white/15 bg-[#050816]/80 p-3.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-slate-200">{card.footLeft}</span>
                          <span className="font-bold text-white">{card.footRight}</span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                          <div
                            className={`h-full rounded-full bg-gradient-to-r ${card.barGradient} ${card.progressWidth}`}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}

                {/* Floating Pill Badges */}
                <div className="pointer-events-none absolute -top-2 left-6 z-40 flex items-center gap-1.5 rounded-full border border-white/20 bg-[#0b1128] px-3 py-1.5 text-[11px] font-bold text-white shadow-lg sm:left-12">
                  <Youtube className="h-3.5 w-3.5 text-rose-500" />
                  YouTube Tech
                </div>
                <div className="pointer-events-none absolute right-6 -bottom-1 z-40 flex items-center gap-1.5 rounded-full border border-white/20 bg-[#0b1128] px-3 py-1.5 text-[11px] font-bold text-white shadow-lg sm:right-12">
                  <Instagram className="h-3.5 w-3.5 text-fuchsia-400" />
                  Instagram Reels
                </div>
              </div>

              {/* Swap Controls */}
              <div className="mt-5 flex items-center gap-3 rounded-full border border-white/15 bg-[#090d20]/80 px-4 py-1.5 backdrop-blur-md">
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % DECK_CARDS.length)}
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-violet-300 uppercase hover:text-white"
                >
                  <RefreshCw className="h-3 w-3" />
                  Swap 3D Card
                </button>
                <div className="flex items-center gap-1.5">
                  {DECK_CARDS.map((card, i) => (
                    <button
                      key={card.id}
                      type="button"
                      aria-label={`Focus ${card.title}`}
                      onClick={() => setActiveIndex(i)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        i === activeIndex
                          ? "w-6 bg-gradient-to-r from-indigo-400 to-violet-400"
                          : "w-2 bg-white/25 hover:bg-white/50"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
