import type { User } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { isAdminRole, isSupabaseAuthConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export type AdminAuthState =
  | { status: "unconfigured"; user: null }
  | { status: "unauthenticated"; user: null }
  | { status: "forbidden"; user: User }
  | { status: "authorized"; user: User };

export async function getAdminAuthState(): Promise<AdminAuthState> {
  if (!isSupabaseAuthConfigured()) {
    return { status: "unconfigured", user: null };
  }

  const supabase = await createClient();
  if (!supabase) {
    return { status: "unconfigured", user: null };
  }

  const {
    data: { user },
    error
  } = await supabase.auth.getUser();

  if (error || !user) {
    return { status: "unauthenticated", user: null };
  }

  if (!isAdminRole(user.app_metadata)) {
    return { status: "forbidden", user };
  }

  return { status: "authorized", user };
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const auth = await getAdminAuthState();
  return auth.status === "authorized";
}

export async function requireAdminApi(): Promise<
  { user: User; response: null } | { user: null; response: NextResponse }
> {
  const auth = await getAdminAuthState();

  if (auth.status === "unconfigured") {
    return {
      user: null,
      response: NextResponse.json(
        { error: "Supabase Auth is not configured on the server." },
        { status: 503 }
      )
    };
  }

  if (auth.status === "unauthenticated") {
    return {
      user: null,
      response: NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    };
  }

  if (auth.status === "forbidden") {
    return {
      user: null,
      response: NextResponse.json(
        { error: "Forbidden: admin role required." },
        { status: 403 }
      )
    };
  }

  return { user: auth.user, response: null };
}
