import { NextRequest, NextResponse } from "next/server";
import { sendCreatorApplicationEmail } from "@/lib/mailer";
import { createCreatorApplication } from "@/lib/store";
import type { CreatorApplication } from "@/lib/types";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<CreatorApplication>;

    const full_name = body.full_name?.trim() || "";
    const channel_name = body.channel_name?.trim() || "";
    const email = body.email?.trim() || "";
    const whatsapp = body.whatsapp?.trim() || "";
    const niche = body.niche?.trim() || "";
    const youtube_url = body.youtube_url?.trim() || "";
    const youtube_subscribers = body.youtube_subscribers?.trim() || "";
    const instagram_url = body.instagram_url?.trim() || "";
    const instagram_followers = body.instagram_followers?.trim() || "0";
    const bio_and_rates = body.bio_and_rates?.trim() || "";

    if (!full_name || !channel_name || !email || !whatsapp || !niche || !bio_and_rates) {
      return NextResponse.json(
        { error: "Please fill in all required creator registration fields including WhatsApp and Niche." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const tempPayload: CreatorApplication = {
      id: "pending",
      full_name,
      channel_name,
      email,
      whatsapp,
      niche,
      youtube_url,
      youtube_subscribers,
      instagram_url,
      instagram_followers,
      bio_and_rates,
      avatar_url: "/avatars/dp-1.jpg",
      status: "pending",
      admin_notes: "",
      email_sent: false,
      created_at: new Date().toISOString()
    };

    const mailResult = await sendCreatorApplicationEmail(tempPayload);

    const saved = await createCreatorApplication(
      {
        full_name,
        channel_name,
        email,
        whatsapp,
        niche,
        youtube_url,
        youtube_subscribers,
        instagram_url,
        instagram_followers,
        bio_and_rates
      },
      mailResult.sent
    );

    return NextResponse.json(
      {
        success: true,
        application: saved,
        emailSent: mailResult.sent,
        message: mailResult.sent
          ? "Creator application submitted and sent to support@mpmedia.in."
          : "Creator application saved successfully! Our talent team will review it shortly."
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to submit creator application" },
      { status: 500 }
    );
  }
}
