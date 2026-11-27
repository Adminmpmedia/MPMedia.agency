import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { createCreator } from "@/lib/store";

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    if (!body.name?.trim() || !body.niche?.trim()) {
      return NextResponse.json(
        { error: "Creator name and niche are required." },
        { status: 400 }
      );
    }

    const creator = await createCreator({
      name: body.name.trim(),
      handle: body.handle?.trim() || `@${body.name.trim().toLowerCase().replace(/[^a-z0-9]/g, "")}`,
      niche: body.niche.trim(),
      bio: body.bio?.trim() || "Tech, AI Tools & SaaS content creator.",
      avatar_url: body.avatar_url?.trim() || "/avatars/creator-1.svg",
      youtube_url: body.youtube_url?.trim() || "",
      youtube_subscribers: body.youtube_subscribers?.trim() || "0",
      instagram_url: body.instagram_url?.trim() || "",
      instagram_followers: body.instagram_followers?.trim() || "0",
      engagement_rate: body.engagement_rate?.trim() || "5.5%",
      location: body.location?.trim() || "India",
      featured: Boolean(body.featured ?? true),
      status: body.status === "paused" ? "paused" : "approved"
    });

    return NextResponse.json({ creator }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create creator" },
      { status: 500 }
    );
  }
}
