# MP Media — Tech, AI Tools & SaaS Influencer Marketing Agency (`mpmedia.in`)

Full-stack Next.js 15 + Tailwind CSS + Supabase + Gmail SMTP website & Admin Command Center for **MP Media**.

## Features Included

- **MP Media Branding & Dark/Navy/Purple Theme**: Responsive glassmorphism design inspired by modern tech talent agencies.
- **All 12 Sections**:
  1. Announcement Bar & Sticky Navigation (`Navbar.tsx`)
  2. Hero Section with dual CTAs (`HeroSection.tsx`)
  3. Animated Statistics (`45+` Tech & AI Creators, `25+` Brand Partners, `10M+` Monthly Reach)
  4. About MP Media + 3D-layered campaign visual showcase (`AboutSection.tsx`)
  5. Brand Partners Showcase (`BrandPartnersSection.tsx`)
  6. Exclusive Creators Roster with YouTube & Instagram metrics & links (`CreatorsSection.tsx`)
  7. Creator Search, Niche Pills, Platform Filter & Reach Sorting (`CreatorsSection.tsx`)
  8. Services & Collaboration (`ServicesSection.tsx`)
  9. Brand Collaboration Application Form (`ApplicationSection.tsx`)
  10. Creator Registration Form with Brand/Creator Toggle (`ApplicationSection.tsx`)
  11. Contact Section with Business Gmail, Instagram & WhatsApp (`ContactSection.tsx`)
  12. 4-Column Professional Footer (`Footer.tsx`)
- **Supabase Integration + Local Preview Fallback**:
  - Uses Supabase PostgreSQL (`supabase/schema.sql`) when `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are configured.
  - Automatically falls back to `data/runtime-store.json` locally if Supabase keys are not yet entered so every feature works out-of-the-box.
- **Business Gmail Delivery**:
  - Sends formatted HTML notifications to your business Gmail via Nodemailer (`GMAIL_USER` + `GMAIL_APP_PASSWORD`).
- **Secure Admin Dashboard (`/admin`)**:
  - Protected via HMAC-SHA256 signed HTTP-only session cookie.
  - Add, edit, pause/activate, and delete creators.
  - Approve (and auto-publish to public roster) or reject creator applications.
  - Manage brand enquiries, update status, and reply directly via Gmail.

## Setup & Deployment

1. **Install & Run Locally**:
   ```bash
   npm install
   cp .env.example .env.local
   npm run dev
   ```
   Open `http://localhost:3000` (Homepage) and `http://localhost:3000/admin` (Admin Dashboard).

2. **Connect Supabase**:
   - Create a project at [supabase.com](https://supabase.com).
   - Open **SQL Editor** and run the contents of `supabase/schema.sql`.
   - Copy `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` into `.env.local` (and Vercel Project Environment Variables).

3. **Connect Business Gmail**:
   - Enable 2-Step Verification on your Google Account.
   - Generate an App Password at [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords).
   - Set `GMAIL_USER`, `GMAIL_APP_PASSWORD`, and `APPLICATION_RECEIVER_EMAIL` in `.env.local`.

4. **Deploy to Vercel**:
   - Push to GitHub and import into Vercel, or run `vercel deploy`.
   - Set all variables from `.env.example` in Vercel's Environment Variables settings (especially `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET`).
