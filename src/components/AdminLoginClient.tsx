"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertTriangle, ArrowLeft, Loader2, Lock, LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { isAdminRole } from "@/lib/supabase/config";

interface AdminLoginClientProps {
  supabaseConfigured: boolean;
  nextPath: string;
  initialForbiddenEmail: string | null;
  initialError?: string | null;
}

export default function AdminLoginClient({
  supabaseConfigured,
  nextPath,
  initialForbiddenEmail,
  initialError
}: AdminLoginClientProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(initialError ?? null);
  const [loading, setLoading] = useState(false);
  const [forbiddenEmail, setForbiddenEmail] = useState<string | null>(
    initialForbiddenEmail
  );

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!supabaseConfigured) return;

    setLoading(true);
    setError(null);

    try {
      const supabase = createClient();
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password
      });

      if (signInError) {
        throw new Error(signInError.message);
      }

      if (!isAdminRole(data.user?.app_metadata)) {
        await supabase.auth.signOut();
        setForbiddenEmail(null);
        throw new Error(
          "Your account is authenticated, but lacks admin privileges (app_metadata.role must be 'admin')."
        );
      }

      setPassword("");
      router.push(nextPath);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign-in failed.");
    } finally {
      setLoading(false);
    }
  }

  async function handleSignOut() {
    if (!supabaseConfigured) return;
    setLoading(true);
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      setForbiddenEmail(null);
      setError(null);
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-hero-mesh flex min-h-screen items-center justify-center px-4 py-12">
      <div className="glass-panel w-full max-w-md rounded-3xl p-8">
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 transition hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to mpmedia.in
          </Link>
          <span className="inline-flex items-center gap-1 rounded-full border border-violet-400/30 bg-violet-500/10 px-2.5 py-1 text-[10px] font-bold text-violet-300 uppercase">
            <Lock className="h-3 w-3" />
            Protected
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="h-11 w-11 overflow-hidden rounded-2xl bg-white p-0.5 ring-1 ring-violet-400/35">
            <img
              src="/mp-media-logo.jpg"
              alt="MP Media Logo"
              className="h-full w-full object-contain"
            />
          </div>
          <div>
            <h1 className="font-display text-xl font-bold text-white">
              MP Media Admin
            </h1>
            <p className="text-xs text-slate-400">
              Sign in with Supabase Auth to manage creators &amp; enquiries
            </p>
          </div>
        </div>

        {!supabaseConfigured && (
          <div className="mt-5 rounded-xl border border-amber-400/40 bg-amber-500/10 p-4 text-xs text-amber-200">
            <div className="flex items-center gap-2 font-semibold">
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-300" />
              Supabase Auth is not configured yet
            </div>
            <p className="mt-1.5 leading-relaxed text-amber-100/80">
              Set <code>NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
              <code>NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code> (or{" "}
              <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>) in <code>.env.local</code>,
              then restart the dev server.
            </p>
          </div>
        )}

        {forbiddenEmail && (
          <div className="mt-5 rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-xs text-rose-200">
            <p className="font-semibold">Admin role required</p>
            <p className="mt-1 text-rose-200/85">
              Signed in as <strong>{forbiddenEmail}</strong>, which does not have{" "}
              <code>app_metadata.role = &quot;admin&quot;</code>.
            </p>
            <button
              type="button"
              disabled={loading}
              onClick={handleSignOut}
              className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-rose-400/40 bg-rose-500/20 px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-rose-500/30"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign out &amp; switch account
            </button>
          </div>
        )}

        {error && (
          <div className="mt-5 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs text-rose-200">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-300">
              Admin Email
            </label>
            <input
              type="email"
              required
              autoComplete="off"
              disabled={!supabaseConfigured || loading}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your admin email"
              className="w-full rounded-xl border border-white/10 bg-[#050814] px-4 py-3 text-sm text-white focus:border-violet-400/60 focus:outline-none disabled:opacity-50"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-300">
              Password
            </label>
            <input
              type="password"
              required
              autoComplete="current-password"
              disabled={!supabaseConfigured || loading}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your Supabase account password"
              className="w-full rounded-xl border border-white/10 bg-[#050814] px-4 py-3 text-sm text-white focus:border-violet-400/60 focus:outline-none disabled:opacity-50"
            />
          </div>

          <button
            type="submit"
            disabled={!supabaseConfigured || loading}
            className="btn-primary-gradient flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-xs font-bold tracking-wider text-white uppercase disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                SIGNING IN...
              </>
            ) : (
              "SIGN IN TO DASHBOARD"
            )}
          </button>
        </form>

        <div className="mt-6 rounded-xl border border-white/10 bg-[#050814]/80 p-3.5 text-[11px] leading-relaxed text-slate-400">
          <span className="font-semibold text-slate-200">Admin access setup:</span>{" "}
          Create a user in Supabase Auth and set{" "}
          <code className="text-violet-300">
            {`{"role": "admin"}`}
          </code>{" "}
          in their <code>app_metadata</code>.
        </div>
      </div>
    </div>
  );
}
