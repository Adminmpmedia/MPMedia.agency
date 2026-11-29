"use client";

import { Quote, Star } from "lucide-react";

const REVIEWS = [
  {
    name: "Rohan Verma",
    role: "Head of Growth, FlowPilot AI",
    type: "Brand Partner",
    initials: "RV",
    quote:
      "MP Media matched us with 6 AI creators in 48 hours. Their scripting and tracking delivered a 3.9x trial signup lift on our product launch week."
  },
  {
    name: "Jasmeet Kaur",
    role: "EdTech Creator (@studywithjasmeet • 515K)",
    type: "Exclusive Creator",
    initials: "JK",
    quote:
      "Transparent 15% agency fee, fast brand approvals, and relevant AI & SaaS sponsorships that genuinely fit my audience."
  },
  {
    name: "Ankit Malhotra",
    role: "Founder, PromptStack SaaS",
    type: "Brand Partner",
    initials: "AM",
    quote:
      "Zero guesswork—every Instagram Reel hit our product demo brief cleanly and drove high-intent developer signups straight from launch day."
  },
  {
    name: "Suhail Khan",
    role: "AI Tools Creator (@bytepilot.ai • 47K)",
    type: "Exclusive Creator",
    initials: "SK",
    quote:
      "MP Media handles brand negotiations and campaign briefs smoothly so I can focus purely on producing high-retention AI tool content."
  }
];

export default function ReviewsSection() {
  return (
    <section id="reviews" className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-500/15 px-3.5 py-1 text-[11px] font-bold tracking-widest text-violet-200 uppercase backdrop-blur-md">
            CLIENT &amp; CREATOR REVIEWS
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Trusted by Leading Brands &amp; Creators
          </h2>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">
            Real feedback from SaaS teams and tech influencers scaling together with MP
            Media.
          </p>
        </div>

        <div className="perspective-scene mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {REVIEWS.map((review) => (
            <article
              key={review.name}
              className="glass-card group relative flex flex-col justify-between rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5"
            >
              <Quote className="pointer-events-none absolute top-5 right-5 h-8 w-8 text-violet-400/20 transition group-hover:text-violet-300/40" />
              <div>
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-amber-400" />
                  ))}
                  <span className="ml-2 rounded-full border border-violet-400/25 bg-violet-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-violet-200">
                    {review.type}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-200">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 font-display text-xs font-extrabold text-white shadow-md">
                  {review.initials}
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-white">
                    {review.name}
                  </div>
                  <div className="text-xs text-slate-400">{review.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
