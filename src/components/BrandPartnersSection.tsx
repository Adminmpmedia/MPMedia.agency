import { BRAND_PARTNERS } from "@/lib/seed-data";
import { Building2, Sparkles } from "lucide-react";

export default function BrandPartnersSection() {
  return (
    <section id="brands" className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel relative overflow-hidden rounded-3xl px-6 py-10 sm:px-10 sm:py-14">
          {/* Header */}
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/25 bg-violet-500/10 px-3.5 py-1 text-[11px] font-bold tracking-widest text-violet-300 uppercase">
              <Building2 className="h-3 w-3" />
              OUR VALUABLE PARTNERS
            </div>
            <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
              Leading Brands That Trust MP Media
            </h2>
            <p className="mt-3 text-sm text-slate-300 sm:text-base">
              We craft strategic creator partnerships and product-led sponsorships for
              high-growth SaaS, AI tools, cloud infrastructure, and software teams.
            </p>
          </div>

          {/* Brand Cards Grid */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {BRAND_PARTNERS.map((brand) => (
              <div
                key={brand.id}
                className={`group relative flex min-h-[195px] flex-col justify-between overflow-hidden rounded-2xl border bg-gradient-to-br p-5 transition-all duration-300 hover:-translate-y-1.5 ${brand.accentClass}`}
                style={{
                  boxShadow: `0 16px 40px -22px ${brand.glowColor}`
                }}
              >
                {/* Watermark Monogram */}
                <span className="pointer-events-none absolute -right-2 -bottom-4 select-none font-display text-7xl font-black tracking-tighter text-white/[0.06] transition-transform duration-300 group-hover:scale-110">
                  {brand.monogram}
                </span>

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 font-display text-xs font-extrabold text-white">
                      {brand.monogram}
                    </span>
                    <span className="rounded-full bg-black/30 px-2.5 py-0.5 text-[10px] font-semibold text-slate-200">
                      {brand.category}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-white">
                    {brand.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    {brand.description}
                  </p>
                </div>

                <div className="relative z-10 mt-4 flex items-center gap-1.5 border-t border-white/10 pt-3 text-[11px] font-semibold text-violet-200">
                  <Sparkles className="h-3 w-3 text-violet-300" />
                  {brand.campaignMetric}
                </div>
              </div>
            ))}
          </div>

          {/* Caption */}
          <p className="mt-8 text-center text-xs text-slate-400">
            Empowering 25+ next-gen software, AI, and SaaS companies with full-funnel ROI
            campaigns, product launches, and long-term creator ambassadors.
          </p>
        </div>
      </div>
    </section>
  );
}
