import nodemailer from "nodemailer";
import type { BrandApplication, CreatorApplication } from "./types";

interface MailResult {
  sent: boolean;
  error?: string;
}

function getTransporter() {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;

  if (!user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user,
      pass
    }
  });
}

function getReceiverEmail(): string {
  return (
    process.env.APPLICATION_RECEIVER_EMAIL ||
    process.env.GMAIL_USER ||
    process.env.NEXT_PUBLIC_CONTACT_EMAIL ||
    "partnerships@mpmedia.in"
  );
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function sendBrandApplicationEmail(
  app: BrandApplication
): Promise<MailResult> {
  const transporter = getTransporter();
  if (!transporter) {
    return {
      sent: false,
      error: "GMAIL_USER / GMAIL_APP_PASSWORD not configured in environment."
    };
  }

  const receiver = getReceiverEmail();
  const html = `
    <div style="font-family: Arial, sans-serif; background:#070b1a; color:#f8fafc; padding:28px; border-radius:14px; max-width:640px;">
      <div style="border-bottom:1px solid #2e1065; padding-bottom:14px; margin-bottom:20px;">
        <span style="display:inline-block; background:#6d28d9; color:#fff; font-size:11px; font-weight:700; padding:4px 10px; border-radius:999px; letter-spacing:1px;">NEW BRAND COLLABORATION</span>
        <h2 style="margin:12px 0 4px; color:#ffffff;">${escapeHtml(app.company_name)}</h2>
        <p style="margin:0; color:#94a3b8; font-size:13px;">Submitted via MP Media (mpmedia.in)</p>
      </div>
      <table style="width:100%; border-collapse:collapse; font-size:14px;">
        <tr><td style="padding:8px 0; color:#94a3b8; width:170px;">Contact Name</td><td style="padding:8px 0; color:#fff; font-weight:600;">${escapeHtml(app.full_name)}</td></tr>
        <tr><td style="padding:8px 0; color:#94a3b8;">Work Email</td><td style="padding:8px 0; color:#c4b5fd;">${escapeHtml(app.work_email)}</td></tr>
        <tr><td style="padding:8px 0; color:#94a3b8;">WhatsApp</td><td style="padding:8px 0; color:#34d399; font-weight:600;">${escapeHtml(app.whatsapp || "N/A")}</td></tr>
        <tr><td style="padding:8px 0; color:#94a3b8;">Website</td><td style="padding:8px 0; color:#fff;">${escapeHtml(app.website_url || "N/A")}</td></tr>
        <tr><td style="padding:8px 0; color:#94a3b8;">Estimated Budget</td><td style="padding:8px 0; color:#34d399; font-weight:600;">${escapeHtml(app.budget_range)}</td></tr>
      </table>
      <div style="margin-top:18px; padding:14px; background:#0f172a; border:1px solid #1e293b; border-radius:10px;">
        <div style="font-size:12px; color:#94a3b8; margin-bottom:6px;">KEY MARKETING OBJECTIVES</div>
        <div style="font-size:14px; line-height:1.6; color:#e2e8f0;">${escapeHtml(app.objectives).replace(/\n/g, "<br/>")}</div>
      </div>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"MP Media Portal" <${process.env.GMAIL_USER}>`,
      to: receiver,
      replyTo: app.work_email,
      subject: `[MP Media] Brand Enquiry: ${app.company_name} (${app.integration_focus})`,
      html
    });
    return { sent: true };
  } catch (err) {
    return {
      sent: false,
      error: err instanceof Error ? err.message : "Failed to send email"
    };
  }
}

export async function sendCreatorApplicationEmail(
  app: CreatorApplication
): Promise<MailResult> {
  const transporter = getTransporter();
  if (!transporter) {
    return {
      sent: false,
      error: "GMAIL_USER / GMAIL_APP_PASSWORD not configured in environment."
    };
  }

  const receiver = getReceiverEmail();
  const html = `
    <div style="font-family: Arial, sans-serif; background:#070b1a; color:#f8fafc; padding:28px; border-radius:14px; max-width:640px;">
      <div style="border-bottom:1px solid #2e1065; padding-bottom:14px; margin-bottom:20px;">
        <span style="display:inline-block; background:#4f46e5; color:#fff; font-size:11px; font-weight:700; padding:4px 10px; border-radius:999px; letter-spacing:1px;">NEW CREATOR APPLICATION</span>
        <h2 style="margin:12px 0 4px; color:#ffffff;">${escapeHtml(app.channel_name)}</h2>
        <p style="margin:0; color:#94a3b8; font-size:13px;">Submitted via MP Media (mpmedia.in)</p>
      </div>
      <table style="width:100%; border-collapse:collapse; font-size:14px;">
        <tr><td style="padding:8px 0; color:#94a3b8; width:170px;">Creator Name</td><td style="padding:8px 0; color:#fff; font-weight:600;">${escapeHtml(app.full_name)}</td></tr>
        <tr><td style="padding:8px 0; color:#94a3b8;">Email</td><td style="padding:8px 0; color:#c4b5fd;">${escapeHtml(app.email)}</td></tr>
        <tr><td style="padding:8px 0; color:#94a3b8;">WhatsApp</td><td style="padding:8px 0; color:#fff;">${escapeHtml(app.whatsapp || "N/A")}</td></tr>
        <tr><td style="padding:8px 0; color:#94a3b8;">Primary Niche</td><td style="padding:8px 0; color:#fff;">${escapeHtml(app.niche)}</td></tr>
        <tr><td style="padding:8px 0; color:#94a3b8;">Instagram</td><td style="padding:8px 0; color:#fff;">${escapeHtml(app.instagram_followers)} followers — ${escapeHtml(app.instagram_url || "N/A")}</td></tr>
      </table>
      <div style="margin-top:18px; padding:14px; background:#0f172a; border:1px solid #1e293b; border-radius:10px;">
        <div style="font-size:12px; color:#94a3b8; margin-bottom:6px;">BIO, MEDIA KIT & COMMERCIAL DETAILS</div>
        <div style="font-size:14px; line-height:1.6; color:#e2e8f0;">${escapeHtml(app.bio_and_rates).replace(/\n/g, "<br/>")}</div>
      </div>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"MP Media Portal" <${process.env.GMAIL_USER}>`,
      to: receiver,
      replyTo: app.email,
      subject: `[MP Media] Creator Application: ${app.channel_name} (${app.niche})`,
      html
    });
    return { sent: true };
  } catch (err) {
    return {
      sent: false,
      error: err instanceof Error ? err.message : "Failed to send email"
    };
  }
}
