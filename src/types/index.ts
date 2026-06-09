export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  company?: string;
  role?: string;
  onboardingComplete: boolean;
  onboarding?: OnboardingData;
}

export interface OnboardingData {
  companyName: string;
  industry: string;
  role: string;
  teamSize: string;
  selling: string;
  idealCustomer: string;
  markets: string[];
  dealSize: string;
  channels: string[];
  crm: string;
}

export interface Lead {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  title: string;
  company: string;
  companyDomain: string;
  industry: string;
  employees: number;
  location: string;
  score: number;
  icpMatch: number;
  status: "new" | "qualified" | "contacted" | "replied" | "meeting";
  signals: BuyingSignal[];
  enriched: boolean;
  outreachReady: boolean;
  campaignId?: string;
}

export interface BuyingSignal {
  id: string;
  type: "hiring" | "funding" | "tech" | "intent" | "expansion" | "leadership";
  title: string;
  description: string;
  strength: "high" | "medium" | "low";
  detectedAt: string;
}

export interface Account {
  id: string;
  name: string;
  domain: string;
  industry: string;
  employees: number;
  revenue: string;
  location: string;
  score: number;
  leadsCount: number;
  signalsCount: number;
  techStack: string[];
  funding?: string;
}

export interface Campaign {
  id: string;
  name: string;
  type: "byol" | "dfy";
  status: "draft" | "active" | "paused" | "completed";
  leadsCount: number;
  qualifiedCount: number;
  outreachSent: number;
  replyRate: number;
  createdAt: string;
}

export interface OutreachMessage {
  id: string;
  leadId: string;
  type: "email" | "linkedin" | "followup" | "call";
  subject?: string;
  body: string;
  generatedAt: string;
}
