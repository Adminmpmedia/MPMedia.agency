"use client";

import { useState } from "react";
import { Check, Copy, Mail, MessageCircle, ArrowUpRight } from "lucide-react";

export default function ContactSection() {
  const [copied, setCopied] = useState<string | null>(null);

  const email =
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "partnerships@mpmedia.in";
  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919528360217";
  const whatsappDisplay =
    process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY || "+91 95283 60217";

  function handleCopy(value: string, key: string) {
    navigator.clipboard.writeText(value);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  }

  return (
    <section id="contact" className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/25 bg-violet-500/10 px-3.5 py-1 text-[11px] font-bold tracking-widest text-violet-300 uppercase">
            DIRECT CONTACT DESK
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Connect With MP Media
          </h2>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">
            Prefer a direct conversation? Reach our talent &amp; brand partnerships desk on
            Gmail or WhatsApp.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-5 md:grid-cols-2">
          {/* Business Gmail Card */}
          <div className="glass-card flex flex-col justify-between rounded-2xl p-6 transition hover:-translate-y-1 hover:border-violet-400/45">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-rose-400/30 bg-rose-500/15 text-rose-300">
                <Mail className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-white">
                Business Gmail
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                For brand proposals, media kits &amp; campaign briefs.
              </p>
              <p className="mt-4 truncate text-sm font-semibold text-violet-200">
                {email}
              </p>
            </div>

            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={`mailto:${email}?subject=MP%20Media%20Campaign%20Enquiry`}
                className="btn-primary-gradient inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold text-white"
              >
                Email Us
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => handleCopy(email, "email")}
                aria-label="Copy business email"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                {copied === "email" ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {/* WhatsApp Card */}
          <div className="glass-card flex flex-col justify-between rounded-2xl p-6 transition hover:-translate-y-1 hover:border-emerald-400/45">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-500/15 text-emerald-300">
                <MessageCircle className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-white">
                WhatsApp Desk
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Fast creator onboarding &amp; urgent brand launches.
              </p>
              <p className="mt-4 text-sm font-semibold text-emerald-200">
                {whatsappDisplay}
              </p>
            </div>

            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={`https://wa.me/${whatsappNumber}?text=Hi%20MP%20Media%2C%20I%20would%20like%20to%20discuss%20an%20influencer%20collaboration.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-emerald-400/35 bg-emerald-500/15 py-2.5 text-xs font-bold text-emerald-200 transition hover:bg-emerald-500/25 hover:text-white"
              >
                Chat on WhatsApp
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => handleCopy(whatsappDisplay, "wa")}
                aria-label="Copy WhatsApp number"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                {copied === "wa" ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
