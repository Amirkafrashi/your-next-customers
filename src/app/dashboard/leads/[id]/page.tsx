"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowLeft, Mail, MessageSquare, Phone, Radio } from "lucide-react";
import { PageShell } from "@/components/dashboard/page-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MOCK_LEADS, MOCK_OUTREACH } from "@/lib/mock-data";
import { notFound } from "next/navigation";

export default function LeadDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const lead = MOCK_LEADS.find((l) => l.id === id);
  if (!lead) notFound();

  const outreach = MOCK_OUTREACH.filter((o) => o.leadId === lead.id);

  return (
    <PageShell title={`${lead.firstName} ${lead.lastName}`}>
      <Button variant="ghost" size="sm" className="mb-4" asChild>
        <Link href="/dashboard/leads"><ArrowLeft className="h-4 w-4" /> Back to leads</Link>
      </Button>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader><CardTitle>Contact information</CardTitle></CardHeader>
            <CardContent className="grid sm:grid-cols-2 gap-4 text-sm">
              <div><p className="text-slate-500">Email</p><p className="font-medium">{lead.email}</p></div>
              <div><p className="text-slate-500">Title</p><p className="font-medium">{lead.title}</p></div>
              <div><p className="text-slate-500">Company</p><p className="font-medium">{lead.company}</p></div>
              <div><p className="text-slate-500">Location</p><p className="font-medium">{lead.location}</p></div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>AI research summary</CardTitle></CardHeader>
            <CardContent className="text-sm text-slate-600 leading-relaxed">
              {lead.company} is a {lead.industry} company with ~{lead.employees} employees.
              Recent signals indicate strong growth momentum including {lead.signals[0]?.title.toLowerCase()}.
              ICP match score of {lead.icpMatch}% based on firmographics, technographics, and intent data.
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Buying signals</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {lead.signals.map((s) => (
                <div key={s.id} className="flex gap-3 p-3 rounded-lg bg-slate-50">
                  <Radio className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-slate-900">{s.title}</p>
                    <p className="text-sm text-slate-500">{s.description}</p>
                    <Badge variant={s.strength === "high" ? "warning" : "secondary"} className="mt-2">{s.strength}</Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Recommended messaging</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {outreach.map((msg) => (
                <div key={msg.id} className="rounded-lg border border-slate-200 p-4">
                  <div className="flex items-center gap-2 mb-2">
                    {msg.type === "email" && <Mail className="h-4 w-4" />}
                    {msg.type === "linkedin" && <MessageSquare className="h-4 w-4" />}
                    {msg.type === "call" && <Phone className="h-4 w-4" />}
                    <Badge variant="outline">{msg.type}</Badge>
                  </div>
                  {msg.subject && <p className="font-medium text-sm mb-2">{msg.subject}</p>}
                  <p className="text-sm text-slate-600 whitespace-pre-line">{msg.body}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-sm text-slate-500">Lead score</p>
              <p className="text-5xl font-bold text-indigo-600 mt-2">{lead.score}</p>
              <p className="text-sm text-slate-500 mt-2">ICP match: {lead.icpMatch}%</p>
              {lead.outreachReady && <Badge variant="success" className="mt-4">Outreach ready</Badge>}
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Outreach recommendations</CardTitle></CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>✓ Lead with funding news hook</p>
              <p>✓ Reference hiring expansion</p>
              <p>✓ Offer 15-min pipeline audit</p>
              <Button variant="premium" className="w-full mt-4">Generate outreach</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageShell>
  );
}
