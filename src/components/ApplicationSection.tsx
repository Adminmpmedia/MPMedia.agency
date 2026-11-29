"use client";

import { useEffect, useState } from "react";
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  Loader2,
  Percent,
  Sparkles,
  UserCheck
} from "lucide-react";
import { CREATOR_NICHES } from "@/lib/seed-data";

interface ApplicationSectionProps {
  preselectedMode?: "brand" | "creator";
  preselectedNote?: string;
}

const BUDGET_SUGGESTIONS = [
  "$1,000 - $3,000",
  "$3,000 - $10,000",
  "$10,000 - $25,000",
  "$25,000+",
  "₹50,000 - ₹1,50,000",
  "₹1,50,000+"
];

export default function ApplicationSection({
  preselectedMode,
  preselectedNote
}: ApplicationSectionProps) {
  const [mode, setMode] = useState<"brand" | "creator">("brand");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const [brandFeeChoice, setBrandFeeChoice] = useState<"agree" | "disagree" | "">("");
  const [creatorFeeChoice, setCreatorFeeChoice] = useState<"agree" | "disagree" | "">("");

  const [brandForm, setBrandForm] = useState({
    full_name: "",
    company_name: "",
    work_email: "",
    whatsapp: "",
    website_url: "",
    budget_range: "",
    objectives: ""
  });

  const [creatorForm, setCreatorForm] = useState({
    full_name: "",
    channel_name: "",
    email: "",
    whatsapp: "",
    niche: "",
    instagram_url: "",
    instagram_followers: "",
    instagram_avg_views: "",
    instagram_reel_charges: "",
    youtube_url: "",
    youtube_subscribers: "",
    youtube_avg_views: "",
    youtube_video_charges: "",
    bio_and_rates: ""
  });

  const hasYoutubeLink = creatorForm.youtube_url.trim().length > 0;

  useEffect(() => {
    if (preselectedMode) setMode(preselectedMode);
  }, [preselectedMode]);

  useEffect(() => {
    if (preselectedNote) {
      setBrandForm((prev) => ({ ...prev, objectives: preselectedNote }));
    }
  }, [preselectedNote]);

  const contactEmail =
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "support@mpmedia.in";

  async function handleBrandSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (brandFeeChoice !== "agree") {
      setError(
        brandFeeChoice === "disagree"
          ? "You selected Disagree. MP Media requires agreeing to the 15% agency fee policy to submit."
          : "Please select Agree or Disagree for the 15% agency fee policy."
      );
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/applications/brand", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...brandForm,
          objectives: `${brandForm.objectives.trim()}\n\n[15% Agency Fee: Agreed]`
        })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to submit brand application.");
      }

      setSuccessMsg(
        data.message ||
          "Thank you! Your brand collaboration application has been received."
      );
      setBrandForm({
        full_name: "",
        company_name: "",
        work_email: "",
        whatsapp: "",
        website_url: "",
        budget_range: "",
        objectives: ""
      });
      setBrandFeeChoice("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  async function handleCreatorSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (
      !creatorForm.instagram_url.trim() ||
      !creatorForm.instagram_followers.trim() ||
      !creatorForm.instagram_avg_views.trim() ||
      !creatorForm.instagram_reel_charges.trim()
    ) {
      setError(
        "Please fill in all required Instagram details (URL, Followers, Avg. Reel Views, and Reels Charges)."
      );
      return;
    }

    if (
      hasYoutubeLink &&
      (!creatorForm.youtube_subscribers.trim() ||
        !creatorForm.youtube_avg_views.trim() ||
        !creatorForm.youtube_video_charges.trim())
    ) {
      setError(
        "Since you entered a YouTube Channel URL, please fill in YouTube Subscribers, YouTube Avg. Views, and YouTube Video Charges."
      );
      return;
    }

    if (creatorFeeChoice !== "agree") {
      setError(
        creatorFeeChoice === "disagree"
          ? "You selected Disagree. MP Media requires agreeing to the 15% agency fee policy to register."
          : "Please select Agree or Disagree for the 15% agency fee policy."
      );
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/applications/creator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...creatorForm,
          bio_and_rates: `${creatorForm.bio_and_rates.trim()}\n\n[15% Agency Fee: Agreed]`
        })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to submit creator registration.");
      }

      setSuccessMsg(
        data.message ||
          "Thank you! Your creator profile has been submitted for MP Media review."
      );
      setCreatorForm({
        full_name: "",
        channel_name: "",
        email: "",
        whatsapp: "",
        niche: "",
        instagram_url: "",
        instagram_followers: "",
        instagram_avg_views: "",
        instagram_reel_charges: "",
        youtube_url: "",
        youtube_subscribers: "",
        youtube_avg_views: "",
        youtube_video_charges: "",
        bio_and_rates: ""
      });
      setCreatorFeeChoice("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  function renderFeePolicy(
    choice: "agree" | "disagree" | "",
    onChange: (val: "agree" | "disagree") => void
  ) {
    return (
      <div className="rounded-2xl border border-violet-400/25 bg-violet-500/10 p-4 backdrop-blur-md">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5">
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-violet-500/25 text-violet-200">
              <Percent className="h-3.5 w-3.5" />
            </span>
            <div>
              <p className="text-xs font-bold text-white">
                15% Agency Fee Policy *
              </p>
              <p className="mt-0.5 text-[11px] text-slate-300">
                MP Media applies a transparent <strong>15% agency fee</strong> on managed
                brand &amp; creator collaborations.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => onChange("agree")}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                choice === "agree"
                  ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30"
                  : "border border-white/15 bg-[#050814] text-slate-300 hover:border-emerald-400/50 hover:text-white"
              }`}
            >
              ✓ Agree
            </button>
            <button
              type="button"
              onClick={() => onChange("disagree")}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                choice === "disagree"
                  ? "bg-rose-500 text-white shadow-lg shadow-rose-500/30"
                  : "border border-white/15 bg-[#050814] text-slate-300 hover:border-rose-400/50 hover:text-white"
              }`}
            >
              ✕ Disagree
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section id="apply" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-11">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-violet-600/25 blur-[95px]" />

          <div className="relative text-center">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/25 bg-violet-500/10 px-3.5 py-1 text-[11px] font-bold tracking-widest text-violet-300 uppercase">
              <Sparkles className="h-3 w-3" />
              QUICK COLLABORATION / WORK WITH US
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Apply For Active Collaboration
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300">
              Whether you&apos;re an AI or SaaS brand seeking targeted creator reach or a
              tech creator seeking exclusive sponsorships, apply below or email{" "}
              <a
                href={`mailto:${contactEmail}`}
                className="font-semibold text-violet-300 underline decoration-violet-400/40 underline-offset-4 hover:text-white"
              >
                {contactEmail}
              </a>
              .
            </p>

            <div className="mt-7 inline-flex rounded-full border border-white/15 bg-[#050814] p-1.5">
              <button
                type="button"
                onClick={() => {
                  setMode("brand");
                  setError(null);
                  setSuccessMsg(null);
                }}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold tracking-wider transition ${
                  mode === "brand"
                    ? "btn-primary-gradient text-white"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                <Building2 className="h-3.5 w-3.5" />
                I AM A BRAND
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("creator");
                  setError(null);
                  setSuccessMsg(null);
                }}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold tracking-wider transition ${
                  mode === "creator"
                    ? "btn-primary-gradient text-white"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                <UserCheck className="h-3.5 w-3.5" />
                I AM A CREATOR
              </button>
            </div>
          </div>

          {error && (
            <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          {successMsg && (
            <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-200">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>{successMsg}</span>
            </div>
          )}

          {mode === "brand" ? (
            <form onSubmit={handleBrandSubmit} className="relative mt-8 space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={brandForm.full_name}
                    onChange={(e) =>
                      setBrandForm({ ...brandForm, full_name: e.target.value })
                    }
                    placeholder="e.g. Priyansh Sharma"
                    className="w-full rounded-xl border border-white/10 bg-[#050814]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-400/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Brand / Company Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={brandForm.company_name}
                    onChange={(e) =>
                      setBrandForm({ ...brandForm, company_name: e.target.value })
                    }
                    placeholder="e.g. FlowPilot AI / SaaS Corp"
                    className="w-full rounded-xl border border-white/10 bg-[#050814]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-400/60 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Work Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={brandForm.work_email}
                    onChange={(e) =>
                      setBrandForm({ ...brandForm, work_email: e.target.value })
                    }
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-white/10 bg-[#050814]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-400/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={brandForm.whatsapp}
                    onChange={(e) =>
                      setBrandForm({ ...brandForm, whatsapp: e.target.value })
                    }
                    placeholder="e.g. +91 95283 60217"
                    className="w-full rounded-xl border border-white/10 bg-[#050814]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-400/60 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Product / Website URL
                  </label>
                  <input
                    type="url"
                    value={brandForm.website_url}
                    onChange={(e) =>
                      setBrandForm({ ...brandForm, website_url: e.target.value })
                    }
                    placeholder="https://yourproduct.ai"
                    className="w-full rounded-xl border border-white/10 bg-[#050814]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-400/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Estimated Campaign Budget * (Custom)
                  </label>
                  <input
                    type="text"
                    required
                    list="brand-budget-options"
                    value={brandForm.budget_range}
                    onChange={(e) =>
                      setBrandForm({ ...brandForm, budget_range: e.target.value })
                    }
                    placeholder="Enter your custom budget (e.g. $5,000 or ₹1,00,000)"
                    className="w-full rounded-xl border border-white/10 bg-[#050814]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-400/60 focus:outline-none"
                  />
                  <datalist id="brand-budget-options">
                    {BUDGET_SUGGESTIONS.map((opt) => (
                      <option key={opt} value={opt} />
                    ))}
                  </datalist>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  Outline Your Key Marketing Objectives *
                </label>
                <textarea
                  rows={4}
                  required
                  value={brandForm.objectives}
                  onChange={(e) =>
                    setBrandForm({ ...brandForm, objectives: e.target.value })
                  }
                  placeholder="Share target creators, desired niche verticals (AI, Dev, SaaS), launch timeline, or KPI goals..."
                  className="w-full rounded-xl border border-white/10 bg-[#050814]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-400/60 focus:outline-none"
                />
              </div>

              {renderFeePolicy(brandFeeChoice, setBrandFeeChoice)}

              <button
                type="submit"
                disabled={loading}
                className="btn-primary-gradient flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-xs font-bold tracking-widest text-white uppercase transition-all duration-300 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    SUBMITTING APPLICATION...
                  </>
                ) : (
                  "SUBMIT COLLABORATION APPLICATION"
                )}
              </button>
            </form>
          ) : (
            <form onSubmit={handleCreatorSubmit} className="relative mt-8 space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={creatorForm.full_name}
                    onChange={(e) =>
                      setCreatorForm({ ...creatorForm, full_name: e.target.value })
                    }
                    placeholder="e.g. Suhail Khan"
                    className="w-full rounded-xl border border-white/10 bg-[#050814]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-400/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Creator / Channel Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={creatorForm.channel_name}
                    onChange={(e) =>
                      setCreatorForm({ ...creatorForm, channel_name: e.target.value })
                    }
                    placeholder="e.g. BytePilot AI"
                    className="w-full rounded-xl border border-white/10 bg-[#050814]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-400/60 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={creatorForm.email}
                    onChange={(e) =>
                      setCreatorForm({ ...creatorForm, email: e.target.value })
                    }
                    placeholder="creator@gmail.com"
                    className="w-full rounded-xl border border-white/10 bg-[#050814]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-400/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={creatorForm.whatsapp}
                    onChange={(e) =>
                      setCreatorForm({ ...creatorForm, whatsapp: e.target.value })
                    }
                    placeholder="+91 95283 60217"
                    className="w-full rounded-xl border border-white/10 bg-[#050814]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-400/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Primary Niche * (Custom)
                  </label>
                  <input
                    type="text"
                    required
                    list="creator-niche-options"
                    value={creatorForm.niche}
                    onChange={(e) =>
                      setCreatorForm({ ...creatorForm, niche: e.target.value })
                    }
                    placeholder="e.g. AI Tools, Tech Reviews..."
                    className="w-full rounded-xl border border-white/10 bg-[#050814]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-400/60 focus:outline-none"
                  />
                  <datalist id="creator-niche-options">
                    {CREATOR_NICHES.map((n) => (
                      <option key={n} value={n} />
                    ))}
                  </datalist>
                </div>
              </div>

              {/* Instagram Section (Required) */}
              <div className="rounded-2xl border border-violet-400/20 bg-[#050814]/55 p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-wider text-violet-200 uppercase">
                    Instagram Metrics &amp; Charges
                  </span>
                  <span className="rounded-full bg-violet-500/20 px-2.5 py-0.5 text-[10px] font-bold text-violet-200 uppercase">
                    Required
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                      Instagram Profile URL *
                    </label>
                    <input
                      type="url"
                      required
                      value={creatorForm.instagram_url}
                      onChange={(e) =>
                        setCreatorForm({ ...creatorForm, instagram_url: e.target.value })
                      }
                      placeholder="https://instagram.com/yourhandle"
                      className="w-full rounded-xl border border-white/10 bg-[#050814]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-400/60 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                      Instagram Followers *
                    </label>
                    <input
                      type="text"
                      required
                      value={creatorForm.instagram_followers}
                      onChange={(e) =>
                        setCreatorForm({
                          ...creatorForm,
                          instagram_followers: e.target.value
                        })
                      }
                      placeholder="e.g. 150K"
                      className="w-full rounded-xl border border-white/10 bg-[#050814]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-400/60 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                      Instagram Avg. Reel Views *
                    </label>
                    <input
                      type="text"
                      required
                      value={creatorForm.instagram_avg_views}
                      onChange={(e) =>
                        setCreatorForm({
                          ...creatorForm,
                          instagram_avg_views: e.target.value
                        })
                      }
                      placeholder="e.g. 50K+"
                      className="w-full rounded-xl border border-white/10 bg-[#050814]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-400/60 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                      Instagram Reels Charges *
                    </label>
                    <input
                      type="text"
                      required
                      value={creatorForm.instagram_reel_charges}
                      onChange={(e) =>
                        setCreatorForm({
                          ...creatorForm,
                          instagram_reel_charges: e.target.value
                        })
                      }
                      placeholder="e.g. ₹15,000 / $200"
                      className="w-full rounded-xl border border-white/10 bg-[#050814]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-400/60 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* YouTube Section (Optional unless URL entered) */}
              <div
                className={`rounded-2xl border p-4 space-y-4 transition-colors ${
                  hasYoutubeLink
                    ? "border-amber-400/40 bg-amber-500/5"
                    : "border-white/10 bg-[#050814]/55"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold tracking-wider text-slate-200 uppercase">
                    YouTube Metrics &amp; Charges
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                      hasYoutubeLink
                        ? "bg-amber-500/20 text-amber-200"
                        : "bg-white/10 text-slate-300"
                    }`}
                  >
                    {hasYoutubeLink ? "All YouTube Fields Required" : "Optional"}
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                      YouTube Channel URL (Optional)
                    </label>
                    <input
                      type="url"
                      value={creatorForm.youtube_url}
                      onChange={(e) =>
                        setCreatorForm({ ...creatorForm, youtube_url: e.target.value })
                      }
                      placeholder="https://youtube.com/@yourchannel"
                      className="w-full rounded-xl border border-white/10 bg-[#050814]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-400/60 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                      YouTube Subscribers {hasYoutubeLink ? "*" : "(Optional)"}
                    </label>
                    <input
                      type="text"
                      required={hasYoutubeLink}
                      value={creatorForm.youtube_subscribers}
                      onChange={(e) =>
                        setCreatorForm({
                          ...creatorForm,
                          youtube_subscribers: e.target.value
                        })
                      }
                      placeholder="e.g. 120K"
                      className="w-full rounded-xl border border-white/10 bg-[#050814]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-400/60 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                      YouTube Avg. Views {hasYoutubeLink ? "*" : "(Optional)"}
                    </label>
                    <input
                      type="text"
                      required={hasYoutubeLink}
                      value={creatorForm.youtube_avg_views}
                      onChange={(e) =>
                        setCreatorForm({
                          ...creatorForm,
                          youtube_avg_views: e.target.value
                        })
                      }
                      placeholder="e.g. 40K+"
                      className="w-full rounded-xl border border-white/10 bg-[#050814]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-400/60 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                      YouTube Video Charges {hasYoutubeLink ? "*" : "(Optional)"}
                    </label>
                    <input
                      type="text"
                      required={hasYoutubeLink}
                      value={creatorForm.youtube_video_charges}
                      onChange={(e) =>
                        setCreatorForm({
                          ...creatorForm,
                          youtube_video_charges: e.target.value
                        })
                      }
                      placeholder="e.g. ₹35,000 / $450"
                      className="w-full rounded-xl border border-white/10 bg-[#050814]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-400/60 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  Channel Bio, Average Views &amp; Commercial Rates *
                </label>
                <textarea
                  rows={4}
                  required
                  value={creatorForm.bio_and_rates}
                  onChange={(e) =>
                    setCreatorForm({ ...creatorForm, bio_and_rates: e.target.value })
                  }
                  placeholder="Tell us about your audience demographics, top AI/tech topics, average views, and reel/video pricing..."
                  className="w-full rounded-xl border border-white/10 bg-[#050814]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-400/60 focus:outline-none"
                />
              </div>

              {renderFeePolicy(creatorFeeChoice, setCreatorFeeChoice)}

              <button
                type="submit"
                disabled={loading}
                className="btn-primary-gradient flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-xs font-bold tracking-widest text-white uppercase transition-all duration-300 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    REGISTERING PROFILE...
                  </>
                ) : (
                  "SUBMIT CREATOR REGISTRATION"
                )}
              </button>
            </form>
          )}

          <p className="mt-4 text-center text-[11px] font-medium tracking-wider text-slate-400 uppercase">
            100% VERIFICATION CHECKS • SAVED DIRECTLY TO SUPABASE
          </p>
        </div>
      </div>
    </section>
  );
}
