import { NextRequest, NextResponse } from "next/server";
import { sendBrandApplicationEmail } from "@/lib/mailer";
import { createBrandApplication } from "@/lib/store";
import type { BrandApplication } from "@/lib/types";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<BrandApplication>;

    const full_name = body.full_name?.trim() || "";
    const company_name = body.company_name?.trim() || "";
    const work_email = body.work_email?.trim() || "";
    const whatsapp = body.whatsapp?.trim() || "";
    const website_url = body.website_url?.trim() || "";
    const integration_focus = body.integration_focus?.trim() || "Brand Collaboration";
    const budget_range = body.budget_range?.trim() || "";
    const objectives = body.objectives?.trim() || "";

    if (!full_name || !company_name || !work_email || !whatsapp || !budget_range || !objectives) {
      return NextResponse.json(
        { error: "Please complete all required brand collaboration fields including WhatsApp and budget." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(work_email)) {
      return NextResponse.json(
        { error: "Please enter a valid work email address." },
        { status: 400 }
      );
    }

    const tempPayload: BrandApplication = {
      id: "pending",
      full_name,
      company_name,
      work_email,
      whatsapp,
      website_url,
      integration_focus,
      budget_range,
      objectives,
      status: "pending",
      admin_notes: "",
      email_sent: false,
      created_at: new Date().toISOString()
    };

    const mailResult = await sendBrandApplicationEmail(tempPayload);

    const saved = await createBrandApplication(
      {
        full_name,
        company_name,
        work_email,
        whatsapp,
        website_url,
        integration_focus,
        budget_range,
        objectives
      },
      mailResult.sent
    );

    return NextResponse.json(
      {
        success: true,
        application: saved,
        emailSent: mailResult.sent,
        message: mailResult.sent
          ? "Brand application submitted and delivered to partnerships@mpmedia.in."
          : "Brand application saved successfully! Our team will review it in the portal."
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to submit brand application" },
      { status: 500 }
    );
  }
}
