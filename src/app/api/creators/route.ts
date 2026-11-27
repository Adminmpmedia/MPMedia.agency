import { NextResponse } from "next/server";
import { listCreators } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const creators = await listCreators(false);
    return NextResponse.json({ creators });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load creators" },
      { status: 500 }
    );
  }
}
