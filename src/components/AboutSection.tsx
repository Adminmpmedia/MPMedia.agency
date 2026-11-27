"use client";

import { CheckCircle2, Cpu, Layers, Sparkles, Youtube, Instagram } from "lucide-react";

const HIGHLIGHTS = [
  "YouTube tech deep-dives, tutorials & dedicated SaaS integrations",
  "High-retention Instagram Reels crafted for AI tools & app launches",
  "ROI-first campaign strategy, creator briefing & conversion tracking",
  "45+ verified creators across AI, developer tooling, cloud & no-code"
];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel relative overflow-hidden rounded-3xl p-7 sm:p-11 lg:p-14">
          {/* Subtle inner glow */}
          <div className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-violet-600/15 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-indigo-600/15 blur-[90px]" />

          <div className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-500/10 px-3.5 py-1 text-[11px] font-bold tracking-widest text-violet-300 uppercase">
                <Sparkles className="h-3 w-3" />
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

            {/* Right Layered 3D-Style Floating Campaign Deck (matching reference layout) */}
            <div className="relative flex min-h-[320px] items-center justify-center lg:col-span-6">
              {/* Back Pink-Rose Card */}
              <div className="animate-float-delayed absolute -left-2 top-4 h-52 w-48 -rotate-12 rounded-3xl border border-pink-400/30 bg-gradient-to-br from-rose-500/80 via-fuchsia-600/75 to-purple-800/80 p-5 shadow-2xl sm:left-6 sm:h-56 sm:w-52">
                <div className="flex items-center justify-between text-[11px] font-bold text-white/90">
                  <span>AI TOOLS</span>
                  <Cpu className="h-4 w-4" />
                </div>
                <div className="mt-6 text-2xl font-extrabold text-white">4.2x ROAS</div>
                <div className="mt-1 text-xs text-pink-100/85">Avg. SaaS trial lift</div>
                <div className="mt-8 h-2 w-full overflow-hidden rounded-full bg-white/20">
                  <div className="h-full w-4/5 rounded-full bg-white" />
                </div>
              </div>

              {/* Back Indigo-Blue Card */}
              <div className="animate-float-delayed absolute -right-2 bottom-4 h-52 w-48 rotate-12 rounded-3xl border border-indigo-300/30 bg-gradient-to-br from-indigo-500/85 via-blue-600/80 to-slate-900/90 p-5 shadow-2xl sm:right-6 sm:h-56 sm:w-52">
                <div className="flex items-center justify-between text-[11px] font-bold text-white/90">
                  <span>REACH</span>
                  <Layers className="h-4 w-4" />
                </div>
                <div className="mt-6 text-2xl font-extrabold text-white">10M+</div>
                <div className="mt-1 text-xs text-indigo-100/85">Monthly tech impressions</div>
                <div className="mt-6 flex items-center gap-1.5 text-[11px] font-semibold text-cyan-200">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  45+ Active Creators
                </div>
              </div>

              {/* Center Main Showcase Card */}
              <div className="animate-float-slow relative z-10 w-64 rounded-3xl border border-violet-300/40 bg-gradient-to-br from-violet-600 via-purple-700 to-indigo-900 p-6 shadow-[0_24px_60px_-10px_rgba(124,58,237,0.7)] sm:w-72">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">
                    Campaign Live
                  </span>
                  <span className="text-xs font-bold text-emerald-300">+184% CTR</span>
                </div>
                <div className="mt-5 font-display text-xl font-bold text-white">
                  MP Media Engine
                </div>
                <p className="mt-1 text-xs text-violet-100/85">
                  Synchronized YouTube &amp; Instagram launches for AI &amp; SaaS products.
                </p>

                <div className="mt-5 space-y-2.5 rounded-2xl bg-black/30 p-3.5 backdrop-blur-md">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-300">Creator Match</span>
                    <span className="font-bold text-white">98.4% Fit</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-11/12 rounded-full bg-gradient-to-r from-cyan-400 to-violet-300" />
                  </div>
                  <div className="flex items-center justify-between pt-1 text-[11px] text-slate-300">
                    <span>YouTube + Reels</span>
                    <span className="text-violet-200 font-semibold">Verified ROI</span>
                  </div>
                </div>
              </div>

              {/* Floating Pill Badges */}
              <div className="absolute -top-2 left-1/4 z-20 flex items-center gap-1.5 rounded-full border border-white/20 bg-[#0b1128]/90 px-3 py-1.5 text-[11px] font-bold text-white shadow-lg backdrop-blur-md">
                <Youtube className="h-3.5 w-3.5 text-rose-500" />
                YouTube Tech
              </div>
              <div className="absolute -bottom-1 left-1/3 z-20 flex items-center gap-1.5 rounded-full border border-white/20 bg-[#0b1128]/90 px-3 py-1.5 text-[11px] font-bold text-white shadow-lg backdrop-blur-md">
                <Instagram className="h-3.5 w-3.5 text-fuchsia-400" />
                Instagram Reels
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
