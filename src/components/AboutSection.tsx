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
      "border-cyan-300/40 bg-gradient-to-br from-violet-600/95 via-indigo-700/90 to-cyan-700/90 shadow-[0_30px_70px_-10px_rgba(99,102,241,0.85)]",
    badge: "Campaign Live",
    rightMetric: "+184% CTR",
    title: "MP Media Engine",
    subtitle: "Synchronized YouTube & Instagram launches for AI & SaaS products.",
    footLeft: "Creator Match",
    footRight: "98.4% Fit",
    progressWidth: "w-11/12",
    barGradient: "from-cyan-300 via-violet-200 to-fuchsia-300"
  },
  {
    id: "ai-tools",
    theme:
      "border-pink-300/40 bg-gradient-to-br from-rose-500/90 via-fuchsia-600/85 to-purple-900/95 shadow-[0_30px_70px_-10px_rgba(236,72,153,0.75)]",
    badge: "AI TOOLS",
    rightMetric: "★ High Intent",
    title: "4.2x ROAS",
    subtitle: "Avg. SaaS trial lift from dedicated AI workflow & gadget breakdowns.",
    footLeft: "Trial Conversion",
    footRight: "4.2x Lift",
    progressWidth: "w-4/5",
    barGradient: "from-amber-300 via-pink-200 to-white"
  },
  {
    id: "reach",
    theme:
      "border-cyan-300/45 bg-gradient-to-br from-cyan-500/90 via-blue-600/85 to-indigo-950/95 shadow-[0_30px_70px_-10px_rgba(6,182,212,0.75)]",
    badge: "GLOBAL REACH",
    rightMetric: "LIVE 24/7",
    title: "10M+ Reach",
    subtitle: "Monthly tech, AI & gadget impressions across Instagram & YouTube.",
    footLeft: "Active Roster",
    footRight: "45+ Creators",
    progressWidth: "w-10/12",
    barGradient: "from-emerald-300 via-cyan-200 to-white"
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
          <div className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-cyan-500/20 blur-[95px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-fuchsia-600/20 blur-[95px]" />

          <div className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-500/10 px-3.5 py-1 text-[11px] font-bold tracking-widest text-cyan-200 uppercase">
                <Sparkles className="h-3 w-3 text-cyan-300" />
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
                  className="btn-primary-gradient inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold tracking-wider text-white"
                >
                  EXPLORE SERVICES
                </a>
                <a
                  href="#apply"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-xs font-bold tracking-wider text-white backdrop-blur-md transition hover:border-cyan-300/50 hover:bg-white/10"
                >
                  BOOK A CAMPAIGN
                </a>
              </div>
            </div>

            {/* Right Interactive 3D Swapping Card Deck */}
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
                      className={`swap-card w-60 rounded-3xl border p-6 backdrop-blur-2xl sm:w-72 ${card.theme}`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">
                          {card.badge}
                        </span>
                        <span className="text-xs font-bold text-cyan-200">
                          {card.rightMetric}
                        </span>
                      </div>

                      <div className="mt-5 font-display text-2xl font-extrabold text-white">
                        {card.title}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-white/85">
                        {card.subtitle}
                      </p>

                      <div className="mt-5 space-y-2 rounded-2xl border border-white/15 bg-black/30 p-3.5 backdrop-blur-md">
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

                {/* Floating 3D Pill Badges */}
                <div className="pointer-events-none absolute -top-2 left-6 z-40 flex items-center gap-1.5 rounded-full border border-white/25 bg-[#09112b]/90 px-3 py-1.5 text-[11px] font-bold text-white shadow-xl backdrop-blur-xl sm:left-12">
                  <Youtube className="h-3.5 w-3.5 text-rose-400" />
                  YouTube Tech
                </div>
                <div className="pointer-events-none absolute right-6 -bottom-1 z-40 flex items-center gap-1.5 rounded-full border border-white/25 bg-[#09112b]/90 px-3 py-1.5 text-[11px] font-bold text-white shadow-xl backdrop-blur-xl sm:right-12">
                  <Instagram className="h-3.5 w-3.5 text-fuchsia-400" />
                  Instagram Reels
                </div>
              </div>

              {/* Swap Controls */}
              <div className="mt-5 flex items-center gap-3 rounded-full border border-white/15 bg-black/30 px-4 py-1.5 backdrop-blur-md">
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % DECK_CARDS.length)}
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-cyan-300 uppercase hover:text-white"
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
                          ? "w-6 bg-gradient-to-r from-cyan-400 to-fuchsia-400"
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
