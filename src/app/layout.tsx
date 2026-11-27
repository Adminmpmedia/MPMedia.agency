import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap"
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap"
});

export const metadata: Metadata = {
  title: "MP Media — Tech, AI Tools & SaaS Influencer Marketing Agency",
  description:
    "MP Media connects innovative AI tools, SaaS, and software brands with 45+ vetted tech creators across YouTube and Instagram. 10M+ monthly reach.",
  keywords: [
    "MP Media",
    "mpmedia.in",
    "tech influencer marketing",
    "AI tools influencer agency",
    "SaaS creator marketing",
    "software YouTube sponsorships"
  ],
  openGraph: {
    title: "MP Media — Tech, AI Tools & SaaS Influencer Marketing Agency",
    description:
      "Partnering with 45+ vetted tech & AI creators to scale SaaS and software brands.",
    url: "https://mpmedia.in",
    siteName: "MP Media",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${spaceGrotesk.variable} dark`}>
      <body className="min-h-screen bg-[#04040a] font-sans text-slate-100 antialiased selection:bg-violet-500/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
