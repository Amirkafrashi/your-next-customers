export const SITE_NAME = "Your Next Customers";
export const SITE_TAGLINE = "Turn Raw Leads Into Your Next Customers";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://openlead.airus.us";
export const SITE_DESCRIPTION =
  "AI-powered lead enrichment, qualification, scoring, and outbound sales for B2B teams.";

export const NAV_LINKS = [
  { label: "Product", href: "/product" },
  { label: "Solutions", href: "/solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Pricing", href: "/pricing" },
  { label: "Demo", href: "/demo" },
  { label: "Blog", href: "/blog" },
] as const;

export const DASHBOARD_NAV = [
  { label: "Dashboard", href: "/dashboard", icon: "LayoutDashboard" },
  { label: "Campaigns", href: "/dashboard/campaigns", icon: "Megaphone" },
  { label: "Leads", href: "/dashboard/leads", icon: "Users" },
  { label: "Accounts", href: "/dashboard/accounts", icon: "Building2" },
  { label: "Signals", href: "/dashboard/signals", icon: "Radio" },
  { label: "Outreach", href: "/dashboard/outreach", icon: "Send" },
  { label: "AI Research", href: "/dashboard/research", icon: "Brain" },
  { label: "Reports", href: "/dashboard/reports", icon: "BarChart3" },
  { label: "Integrations", href: "/dashboard/integrations", icon: "Plug" },
  { label: "Team", href: "/dashboard/team", icon: "UserPlus" },
  { label: "Settings", href: "/dashboard/settings", icon: "Settings" },
] as const;

export const PRICING_TIERS = [
  {
    id: "starter",
    name: "Starter",
    monthly: 99,
    annual: 79,
    description: "For small sales teams getting started with AI lead intelligence.",
    features: [
      "Up to 2,500 leads/month",
      "Basic enrichment",
      "Lead scoring",
      "Email outreach drafts",
      "1 campaign",
      "CSV import",
    ],
    limits: { leads: 2500, campaigns: 1, seats: 2 },
    highlighted: false,
  },
  {
    id: "professional",
    name: "Professional",
    monthly: 299,
    annual: 249,
    description: "For growing teams that need full qualification and research.",
    features: [
      "Up to 10,000 leads/month",
      "Advanced enrichment",
      "Buying signal detection",
      "ICP matching",
      "AI research summaries",
      "5 campaigns",
      "CRM integrations",
    ],
    limits: { leads: 10000, campaigns: 5, seats: 5 },
    highlighted: true,
  },
  {
    id: "growth",
    name: "Growth",
    monthly: 599,
    annual: 499,
    description: "For scale teams running multi-channel outbound at volume.",
    features: [
      "Up to 50,000 leads/month",
      "Done-for-you prospecting",
      "Intent data & signals",
      "Multi-channel outreach",
      "Unlimited campaigns",
      "Priority support",
      "Custom scoring models",
    ],
    limits: { leads: 50000, campaigns: -1, seats: 15 },
    highlighted: false,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    monthly: null,
    annual: null,
    description: "Custom deployment for large revenue organizations.",
    features: [
      "Unlimited leads",
      "SSO & SCIM",
      "Dedicated CSM",
      "Custom AI models",
      "API access",
      "SLA & compliance",
      "White-glove onboarding",
    ],
    limits: { leads: -1, campaigns: -1, seats: -1 },
    highlighted: false,
  },
] as const;
