import crypto from "crypto";
import fs from "fs/promises";
import path from "path";
import { parseMetricCount } from "./format";
import {
  INITIAL_BRAND_APPLICATIONS,
  INITIAL_CREATOR_APPLICATIONS,
  INITIAL_CREATORS
} from "./seed-data";
import {
  getSupabaseAdminClient,
  getSupabasePublicClient,
  isSupabaseConfigured,
  isSupabasePublicConfigured
} from "./supabase";
import { createClient as createServerSupabaseClient } from "./supabase/server";
import type {
  ApplicationStatus,
  BrandApplication,
  Creator,
  CreatorApplication,
  CreatorAppStatus,
  RuntimeStoreData
} from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "runtime-store.json");

async function readLocalStore(): Promise<RuntimeStoreData> {
  try {
    const raw = await fs.readFile(STORE_PATH, "utf8");
    const parsed = JSON.parse(raw) as RuntimeStoreData;
    return {
      creators: Array.isArray(parsed.creators) ? parsed.creators : INITIAL_CREATORS,
      brand_applications: Array.isArray(parsed.brand_applications)
        ? parsed.brand_applications
        : INITIAL_BRAND_APPLICATIONS,
      creator_applications: Array.isArray(parsed.creator_applications)
        ? parsed.creator_applications
        : INITIAL_CREATOR_APPLICATIONS
    };
  } catch {
    const initial: RuntimeStoreData = {
      creators: INITIAL_CREATORS,
      brand_applications: INITIAL_BRAND_APPLICATIONS,
      creator_applications: INITIAL_CREATOR_APPLICATIONS
    };
    await writeLocalStore(initial);
    return initial;
  }
}

async function writeLocalStore(data: RuntimeStoreData): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(STORE_PATH, JSON.stringify(data, null, 2), "utf8");
}

export function getStorageMode(): "supabase" | "supabase_public" | "local" {
  if (isSupabaseConfigured()) return "supabase";
  if (isSupabasePublicConfigured()) return "supabase_public";
  return "local";
}

async function resolveAdminSupabase() {
  return getSupabaseAdminClient() || (await createServerSupabaseClient());
}

// ==========================================
// CREATORS
// ==========================================

export async function listCreators(includePaused = false): Promise<Creator[]> {
  const client = includePaused
    ? await resolveAdminSupabase()
    : getSupabaseAdminClient() || getSupabasePublicClient();

  if (client) {
    let query = client
      .from("creators")
      .select("*")
      .order("featured", { ascending: false })
      .order("instagram_followers_count", { ascending: false });

    if (!includePaused) {
      query = query.eq("status", "approved");
    }

    const { data, error } = await query;
    if (!error && data) {
      return data as Creator[];
    }
  }

  const store = await readLocalStore();
  const list = includePaused
    ? store.creators
    : store.creators.filter((c) => c.status === "approved");
  return [...list].sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return b.instagram_followers_count - a.instagram_followers_count;
  });
}

export async function createCreator(
  input: Omit<
    Creator,
    "id" | "created_at" | "updated_at" | "youtube_subscribers_count" | "instagram_followers_count"
  >
): Promise<Creator> {
  const ytCount = parseMetricCount(input.youtube_subscribers);
  const igCount = parseMetricCount(input.instagram_followers);
  const now = new Date().toISOString();

  const supabase = await resolveAdminSupabase();
  if (supabase) {
    const { data, error } = await supabase
      .from("creators")
      .insert({
        ...input,
        youtube_subscribers_count: ytCount,
        instagram_followers_count: igCount
      })
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data as Creator;
  }

  const store = await readLocalStore();
  const created: Creator = {
    ...input,
    id: `cr-${crypto.randomUUID().slice(0, 8)}`,
    youtube_subscribers_count: ytCount,
    instagram_followers_count: igCount,
    created_at: now,
    updated_at: now
  };
  store.creators.unshift(created);
  await writeLocalStore(store);
  return created;
}

export async function updateCreator(
  id: string,
  patch: Partial<Creator>
): Promise<Creator | null> {
  const computedPatch: Partial<Creator> = {
    ...patch,
    updated_at: new Date().toISOString()
  };

  if (typeof patch.youtube_subscribers === "string") {
    computedPatch.youtube_subscribers_count = parseMetricCount(
      patch.youtube_subscribers
    );
  }
  if (typeof patch.instagram_followers === "string") {
    computedPatch.instagram_followers_count = parseMetricCount(
      patch.instagram_followers
    );
  }

  const supabase = await resolveAdminSupabase();
  if (supabase) {
    const { data, error } = await supabase
      .from("creators")
      .update(computedPatch)
      .eq("id", id)
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data as Creator;
  }

  const store = await readLocalStore();
  const idx = store.creators.findIndex((c) => c.id === id);
  if (idx === -1) return null;
  store.creators[idx] = { ...store.creators[idx], ...computedPatch };
  await writeLocalStore(store);
  return store.creators[idx];
}

export async function deleteCreator(id: string): Promise<boolean> {
  const supabase = await resolveAdminSupabase();
  if (supabase) {
    const { error } = await supabase.from("creators").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return true;
  }

  const store = await readLocalStore();
  const before = store.creators.length;
  store.creators = store.creators.filter((c) => c.id !== id);
  await writeLocalStore(store);
  return store.creators.length < before;
}

// ==========================================
// BRAND APPLICATIONS
// ==========================================

export async function listBrandApplications(): Promise<BrandApplication[]> {
  const supabase = await resolveAdminSupabase();
  if (supabase) {
    const { data, error } = await supabase
      .from("brand_applications")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error && data) return data as BrandApplication[];
  }

  const store = await readLocalStore();
  return [...store.brand_applications].sort((a, b) =>
    b.created_at.localeCompare(a.created_at)
  );
}

export async function createBrandApplication(
  input: Omit<BrandApplication, "id" | "status" | "admin_notes" | "email_sent" | "created_at">,
  emailSent: boolean
): Promise<BrandApplication> {
  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();

  const record: BrandApplication = {
    ...input,
    id,
    status: "pending",
    admin_notes: "",
    email_sent: emailSent,
    created_at: createdAt
  };

  const client = getSupabaseAdminClient() || getSupabasePublicClient();
  if (client) {
    // Do not chain .select() so anon RLS INSERT-only policy works without exposing SELECT
    const { error } = await client.from("brand_applications").insert(record);
    if (error) throw new Error(error.message);
    return record;
  }

  const store = await readLocalStore();
  store.brand_applications.unshift(record);
  await writeLocalStore(store);
  return record;
}

export async function updateBrandApplication(
  id: string,
  patch: { status?: ApplicationStatus; admin_notes?: string }
): Promise<BrandApplication | null> {
  const supabase = await resolveAdminSupabase();
  if (supabase) {
    const { data, error } = await supabase
      .from("brand_applications")
      .update(patch)
      .eq("id", id)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data as BrandApplication;
  }

  const store = await readLocalStore();
  const idx = store.brand_applications.findIndex((b) => b.id === id);
  if (idx === -1) return null;
  store.brand_applications[idx] = { ...store.brand_applications[idx], ...patch };
  await writeLocalStore(store);
  return store.brand_applications[idx];
}

export async function deleteBrandApplication(id: string): Promise<boolean> {
  const supabase = await resolveAdminSupabase();
  if (supabase) {
    const { error } = await supabase
      .from("brand_applications")
      .delete()
      .eq("id", id);
    if (error) throw new Error(error.message);
    return true;
  }

  const store = await readLocalStore();
  const before = store.brand_applications.length;
  store.brand_applications = store.brand_applications.filter((b) => b.id !== id);
  await writeLocalStore(store);
  return store.brand_applications.length < before;
}

// ==========================================
// CREATOR APPLICATIONS
// ==========================================

export async function listCreatorApplications(): Promise<CreatorApplication[]> {
  const supabase = await resolveAdminSupabase();
  if (supabase) {
    const { data, error } = await supabase
      .from("creator_applications")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error && data) return data as CreatorApplication[];
  }

  const store = await readLocalStore();
  return [...store.creator_applications].sort((a, b) =>
    b.created_at.localeCompare(a.created_at)
  );
}

export async function createCreatorApplication(
  input: Omit<
    CreatorApplication,
    "id" | "status" | "admin_notes" | "email_sent" | "created_at" | "avatar_url"
  > & { avatar_url?: string },
  emailSent: boolean
): Promise<CreatorApplication> {
  const avatarNum = (Math.floor(Math.random() * 9) + 1).toString();
  const avatarUrl = input.avatar_url || `/avatars/dp-${avatarNum}.jpg`;
  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();

  const record: CreatorApplication = {
    ...input,
    avatar_url: avatarUrl,
    id,
    status: "pending",
    admin_notes: "",
    email_sent: emailSent,
    created_at: createdAt
  };

  const client = getSupabaseAdminClient() || getSupabasePublicClient();
  if (client) {
    // Do not chain .select() so anon RLS INSERT-only policy works without exposing SELECT
    const { error } = await client.from("creator_applications").insert(record);
    if (error) throw new Error(error.message);
    return record;
  }

  const store = await readLocalStore();
  store.creator_applications.unshift(record);
  await writeLocalStore(store);
  return record;
}

export async function updateCreatorApplication(
  id: string,
  patch: { status?: CreatorAppStatus; admin_notes?: string; publishToRoster?: boolean }
): Promise<{ application: CreatorApplication | null; createdCreator?: Creator }> {
  let updatedApp: CreatorApplication | null = null;
  let createdCreator: Creator | undefined;

  const { publishToRoster, ...dbPatch } = patch;
  const supabase = await resolveAdminSupabase();

  if (supabase) {
    const { data, error } = await supabase
      .from("creator_applications")
      .update(dbPatch)
      .eq("id", id)
      .select()
      .single();
    if (error) throw new Error(error.message);
    updatedApp = data as CreatorApplication;
  } else {
    const store = await readLocalStore();
    const idx = store.creator_applications.findIndex((c) => c.id === id);
    if (idx === -1) return { application: null };
    store.creator_applications[idx] = {
      ...store.creator_applications[idx],
      ...dbPatch
    };
    updatedApp = store.creator_applications[idx];
    await writeLocalStore(store);
  }

  if (updatedApp && patch.status === "approved" && publishToRoster !== false) {
    const handle = updatedApp.channel_name
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
    createdCreator = await createCreator({
      name: updatedApp.channel_name || updatedApp.full_name,
      handle: `@${handle || "creator"}`,
      niche: updatedApp.niche,
      bio: updatedApp.bio_and_rates,
      avatar_url: updatedApp.avatar_url || "/avatars/dp-1.jpg",
      youtube_url: updatedApp.youtube_url,
      youtube_subscribers: updatedApp.youtube_subscribers || "0",
      instagram_url: updatedApp.instagram_url,
      instagram_followers: updatedApp.instagram_followers || "0",
      engagement_rate: "5.8%",
      location: "India",
      featured: true,
      status: "approved"
    });
  }

  return { application: updatedApp, createdCreator };
}

export async function deleteCreatorApplication(id: string): Promise<boolean> {
  const supabase = await resolveAdminSupabase();
  if (supabase) {
    const { error } = await supabase
      .from("creator_applications")
      .delete()
      .eq("id", id);
    if (error) throw new Error(error.message);
    return true;
  }

  const store = await readLocalStore();
  const before = store.creator_applications.length;
  store.creator_applications = store.creator_applications.filter((c) => c.id !== id);
  await writeLocalStore(store);
  return store.creator_applications.length < before;
}
