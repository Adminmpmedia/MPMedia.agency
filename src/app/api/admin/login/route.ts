import { NextResponse } from "next/server";
import { getAdminAuthState } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const auth = await getAdminAuthState();
  return NextResponse.json({
    authenticated: auth.status === "authorized",
    status: auth.status
  });
}

export async function DELETE() {
  const supabase = await createClient();
  if (supabase) {
    await supabase.auth.signOut();
  }
  return NextResponse.json({ success: true });
}
