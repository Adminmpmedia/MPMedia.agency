"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Sparkles, TrendingUp, Users, Building2 } from "lucide-react";

interface AnimatedCounterProps {
  target: number;
  suffix: string;
  duration?: number;
}

function AnimatedCounter({ target, suffix, duration = 1400 }: AnimatedCounterProps) {
  const [value, setValue] = useState(target);
  const hasAnimated = useRef(false);
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.max(1, Math.round(eased * target)));
            if (progress < 1) {
              requestAnimationFrame(tick);
            } else {
              setValue(target);
            }
          };
          setValue(0);
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

const STATS = [
  {
    target: 45,
    suffix: "+",
    label: "TECH & AI CREATORS",
    sub: "Vetted YouTube & Instagram voices",
    icon: Users
  },
  {
    target: 25,
    suffix: "+",
    label: "BRAND PARTNERS",
    sub: "Leading AI, SaaS & cloud teams",
    icon: Building2
  },
  {
    target: 10,
    suffix: "M+",
    label: "MONTHLY REACH & ENGAGEMENT",
    sub: "Across YouTube & Instagram",
    icon: TrendingUp
  }
];

export default function HeroSection() {
  return (
    <section className="bg-hero-mesh relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
      {/* Subtle Ambient Glow Orbs */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[130px]" />
      <div className="pointer-events-none absolute top-40 -left-24 h-72 w-72 rounded-full bg-indigo-600/20 blur-[110px]" />
      <div className="pointer-events-none absolute top-32 -right-24 h-72 w-72 rounded-full bg-purple-600/20 blur-[110px]" />

      <div className="relative mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
        {/* Pill Badge */}
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-500/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-violet-200 backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5 text-violet-400" />
          TECH, AI TOOLS, SAAS &amp; SOFTWARE INFLUENCER AGENCY
        </div>

        {/* Hero Headline */}
        <h1 className="mx-auto max-w-4xl font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-[66px] lg:leading-[1.06]">
          Where Great <span className="gradient-text">Creators</span> Shape Tech
        </h1>

        {/* Hero Subtitle */}
        <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base sm:leading-7">
          At <span className="font-semibold text-white">MP Media</span>, we connect
          high-growth AI tools, SaaS, and software brands with 45+ standout tech
          influencers to run authentic creator campaigns built for measurable adoption.
        </p>

        {/* CTA Buttons */}
        <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4">
          <a
            href="#apply"
            className="btn-primary-gradient inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-xs font-bold tracking-wider text-white transition-all duration-300 hover:-translate-y-0.5 sm:w-auto"
          >
            JOIN AS CREATOR / BRAND
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#creators"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-xs font-bold tracking-wider text-slate-100 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-400/45 hover:bg-white/10 sm:w-auto"
          >
            EXPLORE TALENTS LIST
          </a>
        </div>

        {/* Animated Statistics Row */}
        <div className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
          {STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="stat-card-glow group relative overflow-hidden rounded-2xl px-6 py-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-violet-300/50"
              >
                <div className="pointer-events-none absolute -right-4 -bottom-4 opacity-10 transition-opacity group-hover:opacity-20">
                  <Icon className="h-20 w-20 text-white" />
                </div>
                <div className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                </div>
                <div className="mt-1.5 text-[11px] font-bold tracking-widest text-violet-200 uppercase">
                  {stat.label}
                </div>
                <div className="mt-1 text-[11px] text-slate-300/80">{stat.sub}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
