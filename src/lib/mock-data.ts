import type { Account, Campaign, Lead, OutreachMessage } from "@/types";

export const MOCK_LEADS: Lead[] = [
  {
    id: "lead-1",
    firstName: "Sarah",
    lastName: "Chen",
    email: "sarah.chen@acmefintech.com",
    title: "VP of Sales",
    company: "Acme Fintech",
    companyDomain: "acmefintech.com",
    industry: "Financial Services",
    employees: 450,
    location: "San Francisco, CA",
    score: 92,
    icpMatch: 94,
    status: "qualified",
    enriched: true,
    outreachReady: true,
    campaignId: "camp-1",
    signals: [
      { id: "s1", type: "hiring", title: "Hiring 12 SDRs", description: "Posted 12 sales development roles in the last 30 days", strength: "high", detectedAt: "2026-06-01" },
      { id: "s2", type: "funding", title: "Series C ($85M)", description: "Raised $85M Series C led by Sequoia", strength: "high", detectedAt: "2026-05-15" },
      { id: "s3", type: "tech", title: "Evaluating Salesforce", description: "Job posts mention Salesforce CRM migration", strength: "medium", detectedAt: "2026-05-28" },
    ],
  },
  {
    id: "lead-2",
    firstName: "Marcus",
    lastName: "Weber",
    email: "m.weber@cloudstack.io",
    title: "Head of Revenue Operations",
    company: "CloudStack",
    companyDomain: "cloudstack.io",
    industry: "SaaS",
    employees: 280,
    location: "Austin, TX",
    score: 87,
    icpMatch: 89,
    status: "contacted",
    enriched: true,
    outreachReady: true,
    campaignId: "camp-1",
    signals: [
      { id: "s4", type: "intent", title: "Researching outbound tools", description: "G2 comparison activity for sales engagement platforms", strength: "high", detectedAt: "2026-06-03" },
      { id: "s5", type: "expansion", title: "EMEA expansion", description: "Opened London office, hiring regional sales", strength: "medium", detectedAt: "2026-05-20" },
    ],
  },
  {
    id: "lead-3",
    firstName: "Priya",
    lastName: "Sharma",
    email: "priya@healthpulse.ai",
    title: "Chief Commercial Officer",
    company: "HealthPulse AI",
    companyDomain: "healthpulse.ai",
    industry: "Healthcare",
    employees: 120,
    location: "Boston, MA",
    score: 78,
    icpMatch: 82,
    status: "new",
    enriched: true,
    outreachReady: false,
    campaignId: "camp-2",
    signals: [
      { id: "s6", type: "leadership", title: "New CCO hired", description: "Priya Sharma joined 45 days ago from MedTech Inc", strength: "high", detectedAt: "2026-04-20" },
    ],
  },
  {
    id: "lead-4",
    firstName: "James",
    lastName: "Okafor",
    email: "j.okafor@retailnova.com",
    title: "Director of Business Development",
    company: "RetailNova",
    companyDomain: "retailnova.com",
    industry: "Retail Tech",
    employees: 890,
    location: "Chicago, IL",
    score: 71,
    icpMatch: 76,
    status: "replied",
    enriched: true,
    outreachReady: true,
    campaignId: "camp-1",
    signals: [
      { id: "s7", type: "tech", title: "HubSpot migration", description: "Engineering blog mentions CRM consolidation project", strength: "medium", detectedAt: "2026-05-10" },
    ],
  },
  {
    id: "lead-5",
    firstName: "Elena",
    lastName: "Vasquez",
    email: "elena.v@dataprism.co",
    title: "SVP Sales",
    company: "DataPrism",
    companyDomain: "dataprism.co",
    industry: "Data & Analytics",
    employees: 340,
    location: "New York, NY",
    score: 95,
    icpMatch: 97,
    status: "meeting",
    enriched: true,
    outreachReady: true,
    campaignId: "camp-2",
    signals: [
      { id: "s8", type: "funding", title: "Growth equity round", description: "$120M growth investment from Insight Partners", strength: "high", detectedAt: "2026-05-01" },
      { id: "s9", type: "hiring", title: "Building enterprise sales", description: "8 enterprise AE roles posted", strength: "high", detectedAt: "2026-06-02" },
    ],
  },
];

export const MOCK_ACCOUNTS: Account[] = [
  { id: "acc-1", name: "Acme Fintech", domain: "acmefintech.com", industry: "Financial Services", employees: 450, revenue: "$45M", location: "San Francisco, CA", score: 92, leadsCount: 8, signalsCount: 5, techStack: ["Salesforce", "Outreach", "ZoomInfo"], funding: "Series C - $85M" },
  { id: "acc-2", name: "CloudStack", domain: "cloudstack.io", industry: "SaaS", employees: 280, revenue: "$28M", location: "Austin, TX", score: 87, leadsCount: 5, signalsCount: 3, techStack: ["HubSpot", "Apollo", "Gong"] },
  { id: "acc-3", name: "HealthPulse AI", domain: "healthpulse.ai", industry: "Healthcare", employees: 120, revenue: "$12M", location: "Boston, MA", score: 78, leadsCount: 3, signalsCount: 2, techStack: ["Pipedrive", "LinkedIn Sales Nav"], funding: "Series A - $18M" },
  { id: "acc-4", name: "DataPrism", domain: "dataprism.co", industry: "Data & Analytics", employees: 340, revenue: "$52M", location: "New York, NY", score: 95, leadsCount: 12, signalsCount: 7, techStack: ["Salesforce", "6sense", "Clari"], funding: "Growth - $120M" },
];

export const MOCK_CAMPAIGNS: Campaign[] = [
  { id: "camp-1", name: "Q2 Enterprise Outreach", type: "byol", status: "active", leadsCount: 1250, qualifiedCount: 342, outreachSent: 890, replyRate: 12.4, createdAt: "2026-04-15" },
  { id: "camp-2", name: "FinTech ICP Prospecting", type: "dfy", status: "active", leadsCount: 800, qualifiedCount: 215, outreachSent: 420, replyRate: 15.8, createdAt: "2026-05-01" },
  { id: "camp-3", name: "Healthcare Expansion", type: "dfy", status: "draft", leadsCount: 0, qualifiedCount: 0, outreachSent: 0, replyRate: 0, createdAt: "2026-06-05" },
];

export const MOCK_OUTREACH: OutreachMessage[] = [
  {
    id: "out-1",
    leadId: "lead-1",
    type: "email",
    subject: "Congrats on the Series C — scaling outbound at Acme Fintech",
    body: `Hi Sarah,\n\nCongrats on Acme Fintech's $85M Series C — exciting momentum. I noticed you're scaling the SDR team (12 new roles posted), which usually means pipeline targets are getting more aggressive.\n\nWe help B2B sales teams like yours turn raw lead lists into scored, research-backed opportunities with AI-generated outreach. Teams typically see 3x faster qualification and 40% higher reply rates.\n\nWould a 15-minute walkthrough make sense this week?\n\nBest,\n[Your Name]`,
    generatedAt: "2026-06-06",
  },
  {
    id: "out-2",
    leadId: "lead-1",
    type: "linkedin",
    body: `Sarah — saw Acme Fintech's Series C news and the SDR hiring push. We help revenue teams automate lead enrichment + personalized outreach. Happy to share how similar fintech teams are hitting quota faster. Open to connect?`,
    generatedAt: "2026-06-06",
  },
  {
    id: "out-3",
    leadId: "lead-1",
    type: "followup",
    subject: "Re: Scaling outbound at Acme Fintech",
    body: `Hi Sarah,\n\nWanted to follow up — I put together a quick analysis of how teams in your space are using AI for lead scoring and outreach personalization.\n\nHappy to send it over if useful. Either way, no pressure.\n\nBest,\n[Your Name]`,
    generatedAt: "2026-06-08",
  },
];

export const DEMO_PROSPECTS = [
  { name: "Sarah Chen", company: "Acme Fintech", score: 92, signal: "Series C + Hiring" },
  { name: "Marcus Weber", company: "CloudStack", score: 87, signal: "Intent data" },
  { name: "Elena Vasquez", company: "DataPrism", score: 95, signal: "Growth equity" },
  { name: "James Okafor", company: "RetailNova", score: 71, signal: "CRM migration" },
  { name: "Priya Sharma", company: "HealthPulse AI", score: 78, signal: "New leadership" },
];

export const DASHBOARD_STATS = {
  totalLeads: 2847,
  qualifiedLeads: 892,
  icpMatchRate: 78.4,
  buyingSignals: 156,
  outreachReady: 634,
  pipelineValue: 4_200_000,
  conversionRate: 14.2,
  campaignPerformance: 12.8,
};

export const BLOG_POSTS = [
  { slug: "ai-lead-scoring-guide", title: "The Complete Guide to AI Lead Scoring in 2026", excerpt: "How modern B2B teams use machine learning to prioritize high-intent prospects.", date: "2026-05-28", category: "Lead Scoring" },
  { slug: "buying-signals-b2b", title: "7 Buying Signals That Predict B2B Purchase Intent", excerpt: "From hiring patterns to funding rounds — signals that matter most.", date: "2026-05-15", category: "Intent Data" },
  { slug: "outbound-personalization", title: "Personalized Outbound at Scale: A Playbook", excerpt: "How AI research transforms cold outreach into relevant conversations.", date: "2026-05-02", category: "Outreach" },
];
