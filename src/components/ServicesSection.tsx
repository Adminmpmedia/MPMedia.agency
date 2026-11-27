"use client";

import { ArrowRight, Film, Layers, Rocket, Repeat, Sparkles } from "lucide-react";

interface ServicesSectionProps {
  onSelectService?: (integrationFocus: string) => void;
}

const SERVICES = [
  {
    title: "YouTube Dedicated & Integrated",
    integrationValue: "YouTube Dedicated Videos",
    badge: "Highest Intent",
    icon: Film,
    description:
      "Deep-dive product walkthroughs, AI workflow tutorials, and mid-roll shoutouts that drive qualified SaaS signups and long-tail search traffic.",
    deliverables: ["Custom talking-point brief", "Pinned tracked UTM link", "Usage rights option"]
  },
  {
    title: "Instagram Tech & AI Reels",
    integrationValue: "Instagram Reels & Stories",
    badge: "Viral Discovery",
    icon: Sparkles,
    description:
      "Scroll-stopping 45-second demos and Story link sequences tailored for rapid consumer & prosumer AI tool adoption.",
    deliverables: ["Hook-tested short script", "Story link sticker sequence", "Creator collab tag"]
  },
  {
    title: "Product Hunt & Launch Blitz",
    integrationValue: "Multi-Platform Launch Campaign",
    badge: "Launch Day Lift",
    icon: Rocket,
    description:
      "Synchronized multi-creator drops across YouTube and Instagram timed around v2.0 feature releases or Product Hunt launches.",
    deliverables: ["5-15 coordinated creators", "Synchronized 48h window", "Live campaign tracker"]
  },
  {
    title: "Always-On SaaS Retainers",
    integrationValue: "Long-Term SaaS Ambassador",
    badge: "Compounding ROI",
    icon: Repeat,
    description:
      "Monthly creator ambassador cohorts engineered for predictable CAC, continuous onboarding content, and affiliate revenue.",
    deliverables: ["Quarterly creator renewals", "Monthly ROAS reporting", "Dedicated account lead"]
  }
];

export default function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/25 bg-violet-500/10 px-3.5 py-1 text-[11px] font-bold tracking-widest text-violet-300 uppercase">
            <Layers className="h-3 w-3" />
            SERVICES &amp; COLLABORATION
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Built for High-Converting Tech Campaigns
          </h2>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">
            From single product reviews to 15-creator AI launch blitzes, every campaign is
            managed end-to-end by MP Media.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="glass-card group flex flex-col justify-between rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/45"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/25 to-violet-600/30 text-violet-300 border border-violet-400/25">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-violet-400/25 bg-violet-500/10 px-3 py-1 text-[11px] font-semibold text-violet-200">
                      {service.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {service.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {service.deliverables.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-white/10 bg-[#050814] px-2.5 py-1 text-[11px] text-slate-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectService?.(service.integrationValue)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-violet-300 transition group-hover:text-white"
                  >
                    LAUNCH {service.title.toUpperCase()}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
