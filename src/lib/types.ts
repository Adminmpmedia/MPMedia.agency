export type CreatorNiche =
  | "AI Tools"
  | "SaaS & Productivity"
  | "Software & Dev"
  | "Tech Reviews"
  | "No-Code & Automation";

export interface Creator {
  id: string;
  name: string;
  handle: string;
  niche: CreatorNiche | string;
  bio: string;
  avatar_url: string;
  youtube_url: string;
  youtube_subscribers: string;
  youtube_subscribers_count: number;
  instagram_url: string;
  instagram_followers: string;
  instagram_followers_count: number;
  engagement_rate: string;
  location: string;
  featured: boolean;
  status: "approved" | "paused";
  created_at: string;
  updated_at?: string;
}

export type ApplicationStatus = "pending" | "reviewed" | "approved" | "rejected";

export interface BrandApplication {
  id: string;
  full_name: string;
  company_name: string;
  work_email: string;
  whatsapp: string;
  website_url: string;
  integration_focus: string;
  budget_range: string;
  objectives: string;
  status: ApplicationStatus;
  admin_notes: string;
  email_sent: boolean;
  created_at: string;
}

export type CreatorAppStatus = "pending" | "approved" | "rejected";

export interface CreatorApplication {
  id: string;
  full_name: string;
  channel_name: string;
  email: string;
  whatsapp: string;
  niche: string;
  youtube_url: string;
  youtube_subscribers: string;
  instagram_url: string;
  instagram_followers: string;
  bio_and_rates: string;
  avatar_url: string;
  status: CreatorAppStatus;
  admin_notes: string;
  email_sent: boolean;
  created_at: string;
}

export interface BrandPartner {
  id: string;
  name: string;
  category: string;
  description: string;
  monogram: string;
  accentClass: string;
  glowColor: string;
  campaignMetric: string;
}

export interface RuntimeStoreData {
  creators: Creator[];
  brand_applications: BrandApplication[];
  creator_applications: CreatorApplication[];
}
