"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Building2,
  CheckCircle2,
  Database,
  Edit3,
  ExternalLink,
  Loader2,
  LogOut,
  Mail,
  Plus,
  RefreshCw,
  ShieldCheck,
  Trash2,
  UserCheck,
  Users,
  X,
  XCircle
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { CREATOR_NICHES } from "@/lib/seed-data";
import type {
  ApplicationStatus,
  BrandApplication,
  Creator,
  CreatorApplication
} from "@/lib/types";

interface AdminDashboardClientProps {
  adminEmail: string;
}

type AdminTab = "creators" | "creator_apps" | "brand_apps";

const EMPTY_CREATOR_FORM = {
  name: "",
  handle: "",
  niche: CREATOR_NICHES[0] as string,
  bio: "",
  avatar_url: "/avatars/dp-1.jpg",
  youtube_url: "",
  youtube_subscribers: "",
  instagram_url: "",
  instagram_followers: "",
  engagement_rate: "5.8%",
  location: "India",
  featured: true,
  status: "approved" as "approved" | "paused"
};

export default function AdminDashboardClient({
  adminEmail
}: AdminDashboardClientProps) {
  const router = useRouter();

  const [tab, setTab] = useState<AdminTab>("creators");
  const [loadingData, setLoadingData] = useState(false);
  const [creators, setCreators] = useState<Creator[]>([]);
  const [brandApps, setBrandApps] = useState<BrandApplication[]>([]);
  const [creatorApps, setCreatorApps] = useState<CreatorApplication[]>([]);
  const [storageMode, setStorageMode] = useState<"supabase" | "supabase_public" | "local">("local");
  const [gmailConfigured, setGmailConfigured] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Creator Add/Edit Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCreatorId, setEditingCreatorId] = useState<string | null>(null);
  const [creatorForm, setCreatorForm] = useState(EMPTY_CREATOR_FORM);
  const [savingCreator, setSavingCreator] = useState(false);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  }

  const fetchOverview = useCallback(async () => {
    setLoadingData(true);
    try {
      const res = await fetch("/api/admin/overview", { cache: "no-store" });
      if (res.status === 401 || res.status === 403) {
        router.replace("/admin/login");
        router.refresh();
        return;
      }
      const data = await res.json();
      setCreators(data.creators || []);
      setBrandApps(data.brandApplications || []);
      setCreatorApps(data.creatorApplications || []);
      setStorageMode(data.storageMode || "local");
      setGmailConfigured(Boolean(data.gmailConfigured));
    } finally {
      setLoadingData(false);
    }
  }, [router]);

  useEffect(() => {
    fetchOverview();
  }, [fetchOverview]);

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace("/admin/login");
    router.refresh();
  }

  function openAddCreator() {
    setEditingCreatorId(null);
    setCreatorForm({
      ...EMPTY_CREATOR_FORM,
      avatar_url: `/avatars/dp-${(creators.length % 9) + 1}.jpg`
    });
    setModalOpen(true);
  }

  function openEditCreator(c: Creator) {
    setEditingCreatorId(c.id);
    setCreatorForm({
      name: c.name,
      handle: c.handle,
      niche: c.niche,
      bio: c.bio,
      avatar_url: c.avatar_url,
      youtube_url: c.youtube_url,
      youtube_subscribers: c.youtube_subscribers,
      instagram_url: c.instagram_url,
      instagram_followers: c.instagram_followers,
      engagement_rate: c.engagement_rate,
      location: c.location,
      featured: c.featured,
      status: c.status
    });
    setModalOpen(true);
  }

  async function handleSaveCreator(e: React.FormEvent) {
    e.preventDefault();
    setSavingCreator(true);
    try {
      const url = editingCreatorId
        ? `/api/admin/creators/${editingCreatorId}`
        : "/api/admin/creators";
      const method = editingCreatorId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(creatorForm)
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Save failed");
      }

      setModalOpen(false);
      await fetchOverview();
      showToast(editingCreatorId ? "Creator updated successfully." : "Creator added to roster.");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Error saving creator");
    } finally {
      setSavingCreator(false);
    }
  }

  async function handleDeleteCreator(id: string, name: string) {
    if (!confirm(`Delete creator "${name}" from MP Media?`)) return;
    const res = await fetch(`/api/admin/creators/${id}`, { method: "DELETE" });
    if (res.ok) {
      await fetchOverview();
      showToast(`Removed ${name} from roster.`);
    }
  }

  async function handleCreatorAppDecision(
    id: string,
    status: "approved" | "rejected",
    publishToRoster: boolean
  ) {
    const res = await fetch(`/api/admin/applications/creator/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, publishToRoster })
    });
    if (res.ok) {
      await fetchOverview();
      showToast(
        status === "approved"
          ? "Creator approved & added to public Exclusive Creators roster!"
          : "Creator application marked as rejected."
      );
    }
  }

  async function handleDeleteCreatorApp(id: string) {
    if (!confirm("Delete this creator application?")) return;
    const res = await fetch(`/api/admin/applications/creator/${id}`, {
      method: "DELETE"
    });
    if (res.ok) {
      await fetchOverview();
      showToast("Creator application deleted.");
    }
  }

  async function handleBrandStatusChange(id: string, status: ApplicationStatus) {
    const res = await fetch(`/api/admin/applications/brand/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status })
    });
    if (res.ok) {
      await fetchOverview();
      showToast(`Brand enquiry marked as ${status}.`);
    }
  }

  async function handleDeleteBrandApp(id: string) {
    if (!confirm("Delete this brand enquiry?")) return;
    const res = await fetch(`/api/admin/applications/brand/${id}`, {
      method: "DELETE"
    });
    if (res.ok) {
      await fetchOverview();
      showToast("Brand enquiry deleted.");
    }
  }

  const pendingCreatorCount = creatorApps.filter((a) => a.status === "pending").length;
  const pendingBrandCount = brandApps.filter((b) => b.status === "pending").length;

  return (
    <div className="min-h-screen bg-[#04040a] text-slate-100">
      {/* Admin Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#060919]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 overflow-hidden rounded-xl bg-white p-0.5 ring-1 ring-violet-400/35">
              <img
                src="/mp-media-logo.jpg"
                alt="MP Media Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-base font-bold text-white">
                  MP Media Command Center
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                  <ShieldCheck className="h-3 w-3" />
                  {adminEmail}
                </span>
              </div>
              <div className="mt-0.5 flex flex-wrap items-center gap-3 text-[11px] text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <Database className="h-3 w-3 text-violet-400" />
                  Storage:{" "}
                  <strong className="text-slate-200">
                    {storageMode === "supabase"
                      ? "Supabase PostgreSQL (Full Admin + Forms)"
                      : storageMode === "supabase_public"
                        ? "Supabase Connected (Forms Live • Add Service Role Key for Admin Sync)"
                        : "Local JSON Fallback"}
                  </strong>
                </span>
                <span className="inline-flex items-center gap-1">
                  <Mail className="h-3 w-3 text-violet-400" />
                  Gmail SMTP:{" "}
                  <strong className="text-slate-200">
                    {gmailConfigured ? "Connected" : "Add GMAIL_APP_PASSWORD in .env"}
                  </strong>
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={fetchOverview}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loadingData ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-500/10 px-3.5 py-2 text-xs font-semibold text-violet-200 transition hover:bg-violet-500/20"
            >
              Live Site
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/25 bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-200 transition hover:bg-rose-500/20"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {toast && (
          <div className="mb-6 flex items-center justify-between rounded-2xl border border-emerald-400/35 bg-emerald-500/15 px-4 py-3 text-sm text-emerald-200">
            <span>{toast}</span>
            <button type="button" onClick={() => setToast(null)}>
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* KPI Summary */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Exclusive Creators</span>
              <Users className="h-4 w-4 text-violet-400" />
            </div>
            <div className="mt-2 font-display text-3xl font-extrabold text-white">
              {creators.length}
            </div>
            <div className="mt-1 text-[11px] text-emerald-300">
              {creators.filter((c) => c.status === "approved").length} live on homepage
            </div>
          </div>

          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Creator Applications</span>
              <UserCheck className="h-4 w-4 text-indigo-400" />
            </div>
            <div className="mt-2 font-display text-3xl font-extrabold text-white">
              {creatorApps.length}
            </div>
            <div className="mt-1 text-[11px] text-amber-300">
              {pendingCreatorCount} awaiting approval
            </div>
          </div>

          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Brand Enquiries</span>
              <Building2 className="h-4 w-4 text-fuchsia-400" />
            </div>
            <div className="mt-2 font-display text-3xl font-extrabold text-white">
              {brandApps.length}
            </div>
            <div className="mt-1 text-[11px] text-amber-300">
              {pendingBrandCount} pending review
            </div>
          </div>

          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Quick Actions</span>
              <Plus className="h-4 w-4 text-emerald-400" />
            </div>
            <button
              type="button"
              onClick={openAddCreator}
              className="btn-primary-gradient mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold text-white"
            >
              <Plus className="h-4 w-4" />
              Add New Creator
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setTab("creators")}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                tab === "creators"
                  ? "btn-primary-gradient text-white"
                  : "border border-white/10 bg-white/5 text-slate-300 hover:text-white"
              }`}
            >
              Creators Roster ({creators.length})
            </button>
            <button
              type="button"
              onClick={() => setTab("creator_apps")}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                tab === "creator_apps"
                  ? "btn-primary-gradient text-white"
                  : "border border-white/10 bg-white/5 text-slate-300 hover:text-white"
              }`}
            >
              Creator Applications ({creatorApps.length})
              {pendingCreatorCount > 0 && (
                <span className="ml-2 rounded-full bg-amber-400/20 px-2 py-0.5 text-[10px] text-amber-300">
                  {pendingCreatorCount} new
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setTab("brand_apps")}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                tab === "brand_apps"
                  ? "btn-primary-gradient text-white"
                  : "border border-white/10 bg-white/5 text-slate-300 hover:text-white"
              }`}
            >
              Brand Enquiries ({brandApps.length})
              {pendingBrandCount > 0 && (
                <span className="ml-2 rounded-full bg-amber-400/20 px-2 py-0.5 text-[10px] text-amber-300">
                  {pendingBrandCount} new
                </span>
              )}
            </button>
          </div>
        </div>

        {/* TAB 1: CREATORS ROSTER */}
        {tab === "creators" && (
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {creators.map((creator) => (
              <div key={creator.id} className="glass-card flex flex-col justify-between rounded-2xl p-5">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={creator.avatar_url || "/avatars/creator-1.svg"}
                        alt={creator.name}
                        className="h-12 w-12 rounded-xl border border-white/15 object-cover"
                      />
                      <div>
                        <h3 className="font-display text-base font-bold text-white">
                          {creator.name}
                        </h3>
                        <p className="text-xs text-slate-400">{creator.handle}</p>
                      </div>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                        creator.status === "approved"
                          ? "bg-emerald-500/15 text-emerald-300 border border-emerald-400/30"
                          : "bg-amber-500/15 text-amber-300 border border-amber-400/30"
                      }`}
                    >
                      {creator.status}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
                    <span className="rounded-full bg-violet-500/15 px-2.5 py-0.5 text-violet-200">
                      {creator.niche}
                    </span>
                    <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-slate-300">
                      YT: {creator.youtube_subscribers}
                    </span>
                    <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-slate-300">
                      IG: {creator.instagram_followers}
                    </span>
                  </div>

                  <p className="mt-3 line-clamp-2 text-xs text-slate-300">{creator.bio}</p>
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-3.5">
                  <button
                    type="button"
                    onClick={() => openEditCreator(creator)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteCreator(creator.id, creator.name)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-300 transition hover:bg-rose-500/20"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 2: CREATOR APPLICATIONS */}
        {tab === "creator_apps" && (
          <div className="mt-6 space-y-4">
            {creatorApps.length === 0 ? (
              <div className="glass-card rounded-2xl p-10 text-center text-sm text-slate-400">
                No creator applications submitted yet.
              </div>
            ) : (
              creatorApps.map((app) => (
                <div key={app.id} className="glass-card rounded-2xl p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-lg font-bold text-white">
                          {app.channel_name}
                        </h3>
                        <span className="rounded-full bg-violet-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-violet-200">
                          {app.niche}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                            app.status === "approved"
                              ? "bg-emerald-500/15 text-emerald-300"
                              : app.status === "rejected"
                                ? "bg-rose-500/15 text-rose-300"
                                : "bg-amber-500/15 text-amber-300"
                          }`}
                        >
                          {app.status}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-400">
                        Applicant: <strong className="text-slate-200">{app.full_name}</strong> •{" "}
                        {app.email} {app.whatsapp ? `• WhatsApp: ${app.whatsapp}` : ""}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      {app.youtube_subscribers && (
                        <span className="rounded-lg border border-white/10 bg-[#050814] px-3 py-1.5">
                          YouTube: <strong className="text-white">{app.youtube_subscribers}</strong>
                        </span>
                      )}
                      <span className="rounded-lg border border-white/10 bg-[#050814] px-3 py-1.5">
                        Instagram: <strong className="text-white">{app.instagram_followers}</strong>
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 rounded-xl border border-white/5 bg-[#050814]/80 p-3.5 text-xs leading-relaxed text-slate-300">
                    {app.bio_and_rates}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    {app.status !== "approved" && (
                      <button
                        type="button"
                        onClick={() => handleCreatorAppDecision(app.id, "approved", true)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-4 py-2 text-xs font-bold text-emerald-200 transition hover:bg-emerald-500/25"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Approve &amp; Publish to Roster
                      </button>
                    )}
                    {app.status !== "rejected" && (
                      <button
                        type="button"
                        onClick={() => handleCreatorAppDecision(app.id, "rejected", false)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/35 bg-amber-500/10 px-4 py-2 text-xs font-bold text-amber-200 transition hover:bg-amber-500/20"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        Reject
                      </button>
                    )}
                    <a
                      href={`mailto:${app.email}?subject=MP%20Media%20Creator%20Application%20-%20${encodeURIComponent(app.channel_name)}`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Reply via Gmail
                    </a>
                    <button
                      type="button"
                      onClick={() => handleDeleteCreatorApp(app.id)}
                      className="ml-auto inline-flex items-center gap-1 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-300 transition hover:bg-rose-500/20"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 3: BRAND ENQUIRIES */}
        {tab === "brand_apps" && (
          <div className="mt-6 space-y-4">
            {brandApps.length === 0 ? (
              <div className="glass-card rounded-2xl p-10 text-center text-sm text-slate-400">
                No brand enquiries submitted yet.
              </div>
            ) : (
              brandApps.map((app) => (
                <div key={app.id} className="glass-card rounded-2xl p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-lg font-bold text-white">
                          {app.company_name}
                        </h3>
                        <span className="rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-200">
                          {app.integration_focus}
                        </span>
                        <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                          {app.budget_range}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-400">
                        Contact: <strong className="text-slate-200">{app.full_name}</strong> •{" "}
                        {app.work_email}
                        {app.whatsapp ? ` • WhatsApp: ${app.whatsapp}` : ""}
                        {app.website_url ? ` • ${app.website_url}` : ""}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        value={app.status}
                        onChange={(e) =>
                          handleBrandStatusChange(
                            app.id,
                            e.target.value as ApplicationStatus
                          )
                        }
                        className="rounded-xl border border-white/15 bg-[#050814] px-3 py-1.5 text-xs font-semibold text-white focus:border-violet-400 focus:outline-none"
                      >
                        <option value="pending">Pending</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="approved">Approved</option>
                        <option value="rejected">Rejected</option>
                      </select>
                    </div>
                  </div>

                  <p className="mt-3 rounded-xl border border-white/5 bg-[#050814]/80 p-3.5 text-xs leading-relaxed text-slate-300">
                    {app.objectives}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <a
                      href={`mailto:${app.work_email}?subject=MP%20Media%20x%20${encodeURIComponent(app.company_name)}%20Campaign%20Proposal`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-violet-400/35 bg-violet-500/15 px-4 py-2 text-xs font-bold text-violet-200 transition hover:bg-violet-500/25"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Reply via Gmail
                    </a>
                    <span className="text-[11px] text-slate-500">
                      Gmail Alert: {app.email_sent ? "Delivered" : "Stored in Dashboard"}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDeleteBrandApp(app.id)}
                      className="ml-auto inline-flex items-center gap-1 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-300 transition hover:bg-rose-500/20"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </main>

      {/* ADD / EDIT CREATOR MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="glass-panel max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl p-6 sm:p-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h2 className="font-display text-xl font-bold text-white">
                {editingCreatorId ? "Edit Creator Profile" : "Add New Exclusive Creator"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCreator} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-300">
                    Creator Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={creatorForm.name}
                    onChange={(e) =>
                      setCreatorForm({ ...creatorForm, name: e.target.value })
                    }
                    placeholder="e.g. Aarav Mehta"
                    className="w-full rounded-xl border border-white/10 bg-[#050814] px-3.5 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-300">
                    Handle *
                  </label>
                  <input
                    type="text"
                    required
                    value={creatorForm.handle}
                    onChange={(e) =>
                      setCreatorForm({ ...creatorForm, handle: e.target.value })
                    }
                    placeholder="@aaravtech.ai"
                    className="w-full rounded-xl border border-white/10 bg-[#050814] px-3.5 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-300">
                    Niche *
                  </label>
                  <select
                    value={creatorForm.niche}
                    onChange={(e) =>
                      setCreatorForm({ ...creatorForm, niche: e.target.value })
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#050814] px-3.5 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
                  >
                    {CREATOR_NICHES.map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-300">
                    Status
                  </label>
                  <select
                    value={creatorForm.status}
                    onChange={(e) =>
                      setCreatorForm({
                        ...creatorForm,
                        status: e.target.value as "approved" | "paused"
                      })
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#050814] px-3.5 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
                  >
                    <option value="approved">Approved (Live on Site)</option>
                    <option value="paused">Paused (Hidden)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-300">
                    YouTube Subscribers
                  </label>
                  <input
                    type="text"
                    value={creatorForm.youtube_subscribers}
                    onChange={(e) =>
                      setCreatorForm({
                        ...creatorForm,
                        youtube_subscribers: e.target.value
                      })
                    }
                    placeholder="e.g. 410K"
                    className="w-full rounded-xl border border-white/10 bg-[#050814] px-3.5 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-300">
                    YouTube Channel URL
                  </label>
                  <input
                    type="url"
                    value={creatorForm.youtube_url}
                    onChange={(e) =>
                      setCreatorForm({ ...creatorForm, youtube_url: e.target.value })
                    }
                    placeholder="https://youtube.com/@handle"
                    className="w-full rounded-xl border border-white/10 bg-[#050814] px-3.5 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-300">
                    Instagram Followers
                  </label>
                  <input
                    type="text"
                    value={creatorForm.instagram_followers}
                    onChange={(e) =>
                      setCreatorForm({
                        ...creatorForm,
                        instagram_followers: e.target.value
                      })
                    }
                    placeholder="e.g. 185K"
                    className="w-full rounded-xl border border-white/10 bg-[#050814] px-3.5 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-300">
                    Instagram URL
                  </label>
                  <input
                    type="url"
                    value={creatorForm.instagram_url}
                    onChange={(e) =>
                      setCreatorForm({ ...creatorForm, instagram_url: e.target.value })
                    }
                    placeholder="https://instagram.com/handle"
                    className="w-full rounded-xl border border-white/10 bg-[#050814] px-3.5 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-300">
                    Avatar Image URL
                  </label>
                  <input
                    type="text"
                    value={creatorForm.avatar_url}
                    onChange={(e) =>
                      setCreatorForm({ ...creatorForm, avatar_url: e.target.value })
                    }
                    placeholder="/avatars/creator-1.svg"
                    className="w-full rounded-xl border border-white/10 bg-[#050814] px-3.5 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-300">
                    Engagement Rate
                  </label>
                  <input
                    type="text"
                    value={creatorForm.engagement_rate}
                    onChange={(e) =>
                      setCreatorForm({
                        ...creatorForm,
                        engagement_rate: e.target.value
                      })
                    }
                    placeholder="6.4%"
                    className="w-full rounded-xl border border-white/10 bg-[#050814] px-3.5 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-300">
                  Short Bio *
                </label>
                <textarea
                  rows={3}
                  required
                  value={creatorForm.bio}
                  onChange={(e) =>
                    setCreatorForm({ ...creatorForm, bio: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#050814] px-3.5 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
                />
              </div>

              <label className="flex items-center gap-2 text-xs text-slate-300">
                <input
                  type="checkbox"
                  checked={creatorForm.featured}
                  onChange={(e) =>
                    setCreatorForm({ ...creatorForm, featured: e.target.checked })
                  }
                  className="rounded border-white/20 bg-[#050814]"
                />
                Feature creator at the top of the Exclusive Talents section
              </label>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold text-slate-300 hover:bg-white/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingCreator}
                  className="btn-primary-gradient inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold text-white"
                >
                  {savingCreator && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  {editingCreatorId ? "Save Changes" : "Add Creator"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
