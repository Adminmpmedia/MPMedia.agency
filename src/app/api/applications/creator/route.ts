import { NextRequest, NextResponse } from "next/server";
import { sendCreatorApplicationEmail } from "@/lib/mailer";
import { createCreatorApplication } from "@/lib/store";
import type { CreatorApplication } from "@/lib/types";

interface CreatorRequestBody extends Partial<CreatorApplication> {
  instagram_avg_views?: string;
  instagram_reel_charges?: string;
  youtube_avg_views?: string;
  youtube_video_charges?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as CreatorRequestBody;

    const full_name = body.full_name?.trim() || "";
    const channel_name = body.channel_name?.trim() || "";
    const email = body.email?.trim() || "";
    const whatsapp = body.whatsapp?.trim() || "";
    const niche = body.niche?.trim() || "";
    const youtube_url = body.youtube_url?.trim() || "";
    const youtube_subscribers = body.youtube_subscribers?.trim() || "";
    const youtube_avg_views = body.youtube_avg_views?.trim() || "";
    const youtube_video_charges = body.youtube_video_charges?.trim() || "";
    const instagram_url = body.instagram_url?.trim() || "";
    const instagram_followers = body.instagram_followers?.trim() || "";
    const instagram_avg_views = body.instagram_avg_views?.trim() || "";
    const instagram_reel_charges = body.instagram_reel_charges?.trim() || "";
    const bio_and_rates_raw = body.bio_and_rates?.trim() || "";

    if (
      !full_name ||
      !channel_name ||
      !email ||
      !whatsapp ||
      !niche ||
      !instagram_url ||
      !instagram_followers ||
      !bio_and_rates_raw
    ) {
      return NextResponse.json(
        {
          error:
            "Please fill in all required creator fields including Instagram URL, Followers, Avg. Reel Views, Reels Charges, and Bio."
        },
        { status: 400 }
      );
    }

    if (youtube_url && !youtube_subscribers) {
      return NextResponse.json(
        {
          error:
            "When a YouTube Channel URL is entered, all YouTube fields (Subscribers, Avg. Views, and Video Charges) are required."
        },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const metricsSummary = [
      instagram_avg_views ? `Instagram Avg. Reel Views: ${instagram_avg_views}` : "",
      instagram_reel_charges ? `Instagram Reels Charges: ${instagram_reel_charges}` : "",
      youtube_url
        ? `YouTube Avg. Views: ${youtube_avg_views || "Provided in bio"}`
        : youtube_avg_views
          ? `YouTube Avg. Views: ${youtube_avg_views}`
          : "",
      youtube_url
        ? `YouTube Video Charges: ${youtube_video_charges || "Provided in bio"}`
        : youtube_video_charges
          ? `YouTube Video Charges: ${youtube_video_charges}`
          : ""
    ]
      .filter(Boolean)
      .join("\n");

    const bio_and_rates = metricsSummary
      ? `${metricsSummary}\n\n${bio_and_rates_raw}`
      : bio_and_rates_raw;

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
