"use client";

import { PageShell } from "@/components/dashboard/page-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MOCK_ACCOUNTS } from "@/lib/mock-data";
import { Brain, TrendingUp, Users, Cpu, DollarSign, Globe, Share2 } from "lucide-react";

const RESEARCH_SECTIONS = [
  { icon: Brain, title: "Company summary", key: "summary" },
  { icon: TrendingUp, title: "Growth indicators", key: "growth" },
  { icon: Users, title: "Hiring activity", key: "hiring" },
  { icon: Cpu, title: "Technology stack", key: "tech" },
  { icon: DollarSign, title: "Funding information", key: "funding" },
  { icon: Globe, title: "Website analysis", key: "website" },
  { icon: Share2, title: "Social activity", key: "social" },
];

export default function ResearchPage() {
  const account = MOCK_ACCOUNTS[0];

  return (
    <PageShell title="AI Research">
      <div className="mb-6">
        <select className="rounded-lg border border-slate-200 px-3 py-2 text-sm">
          {MOCK_ACCOUNTS.map((a) => (
            <option key={a.id} value={a.id}>{a.name}</option>
          ))}
        </select>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {RESEARCH_SECTIONS.map((section) => (
          <Card key={section.key}>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <section.icon className="h-4 w-4 text-indigo-600" />
                <CardTitle className="text-base">{section.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-sm text-slate-600 leading-relaxed">
              {section.key === "summary" && `${account.name} is a leading ${account.industry} company headquartered in ${account.location} with approximately ${account.employees} employees and ${account.revenue} in annual revenue.`}
              {section.key === "growth" && "YoY revenue growth estimated at 45%. Expanding into EMEA market with new London office. Product launches in Q2 targeting enterprise segment."}
              {section.key === "hiring" && "12 open sales roles, 4 engineering positions. SDR team expansion indicates aggressive pipeline targets for H2."}
              {section.key === "tech" && account.techStack.join(", ")}
              {section.key === "funding" && (account.funding ?? "No recent funding rounds detected.")}
              {section.key === "website" && "Traffic up 32% MoM. New pricing page and enterprise landing pages added. Case studies section updated."}
              {section.key === "social" && "CEO active on LinkedIn discussing industry trends. Company page engagement up 28%. Recent webinar series on digital transformation."}
            </CardContent>
          </Card>
        ))}
      </div>
      <Card className="mt-4">
        <CardHeader><CardTitle>Competitive intelligence</CardTitle></CardHeader>
        <CardContent className="text-sm text-slate-600">
          Primary competitors: FinStack Pro, RevenueOS, PipelineAI. {account.name} differentiates on AI-native enrichment and faster time-to-value. Recent G2 reviews highlight ease of use.
          <div className="flex gap-2 mt-3">
            <Badge variant="outline">FinStack Pro</Badge>
            <Badge variant="outline">RevenueOS</Badge>
            <Badge variant="outline">PipelineAI</Badge>
          </div>
        </CardContent>
      </Card>
    </PageShell>
  );
}
