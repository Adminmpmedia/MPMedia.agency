import Link from "next/link";
import { BRAND_PARTNERS } from "@/lib/seed-data";

export default function Footer() {
  const email =
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "support@mpmedia.in";
  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919528360217";
  const whatsappDisplay =
    process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY || "+91 95283 60217";

  return (
    <footer className="border-t border-white/10 bg-[#03040a] pt-14 pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Col 1: Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="h-9 w-9 overflow-hidden rounded-lg bg-white p-0.5 ring-1 ring-violet-400/30">
                <img
                  src="/mp-media-logo.jpg"
                  alt="MP Media Logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="font-display text-lg font-bold text-white">
                MP <span className="gradient-text">Media</span>
              </span>
            </Link>
            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              Tech, AI Tools, SaaS &amp; Software Influencer Marketing Agency connecting
              45+ vetted creators with forward-thinking product teams.
            </p>
            <p className="mt-4 text-[11px] text-slate-500">
              © 2026 MP MEDIA • MPMEDIA.IN. ALL RIGHTS RESERVED.
            </p>
          </div>

          {/* Col 2: Company Pillars */}
          <div>
            <h4 className="text-[11px] font-bold tracking-widest text-white uppercase">
              COMPANY PILLARS
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs text-slate-400">
              <li>
                <a href="#about" className="transition hover:text-violet-300">
                  About MP Media
                </a>
              </li>
              <li>
                <a href="#creators" className="transition hover:text-violet-300">
                  Represented Tech Creators
                </a>
              </li>
              <li>
                <a href="#services" className="transition hover:text-violet-300">
                  Campaign Services
                </a>
              </li>
              <li>
                <a href="#apply" className="transition hover:text-violet-300">
                  Apply for Collaboration
                </a>
              </li>
              <li>
                <a href="#reviews" className="transition hover:text-violet-300">
                  Client &amp; Creator Reviews
                </a>
              </li>
              <li>
                <a href="#contact" className="transition hover:text-violet-300">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Leading Tech Partners */}
          <div>
            <h4 className="text-[11px] font-bold tracking-widest text-white uppercase">
              LEADING TECH PARTNERS
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs text-slate-400">
              {BRAND_PARTNERS.map((b) => (
                <li key={b.id}>
                  <a href="#brands" className="transition hover:text-violet-300">
                    {b.name} — {b.category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact Desk */}
          <div>
            <h4 className="text-[11px] font-bold tracking-widest text-white uppercase">
              CONTACT DESK
            </h4>
            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              For brand campaigns, creator onboarding, or media kits, reach our desk:
            </p>
            <div className="mt-3 space-y-2 text-xs">
              <div>
                <a
                  href={`mailto:${email}`}
                  className="font-semibold text-violet-300 hover:text-white"
                >
                  {email}
                </a>
              </div>
              <div>
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-emerald-300"
                >
                  WhatsApp: {whatsappDisplay}
                </a>
              </div>
              <div className="pt-1 text-[11px] font-semibold tracking-wider text-slate-500">
                MPMEDIA.IN • TECH, AI &amp; SAAS NETWORK
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
