import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  getStorageMode,
  listBrandApplications,
  listCreatorApplications,
  listCreators
} from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const [creators, brandApplications, creatorApplications] = await Promise.all([
      listCreators(true),
      listBrandApplications(),
      listCreatorApplications()
    ]);

    return NextResponse.json({
      creators,
      brandApplications,
      creatorApplications,
      storageMode: getStorageMode(),
      gmailConfigured: Boolean(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD)
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load admin overview" },
      { status: 500 }
    );
  }
}
