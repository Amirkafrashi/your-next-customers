"use client";

import Link from "next/link";
import { Plus, Upload, Wand2 } from "lucide-react";
import { PageShell } from "@/components/dashboard/page-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MOCK_CAMPAIGNS } from "@/lib/mock-data";

export default function CampaignsPage() {
  return (
    <PageShell title="Campaigns">
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Card className="hover:border-indigo-200 transition-colors">
          <CardHeader>
            <div className="h-11 w-11 rounded-xl bg-indigo-50 flex items-center justify-center mb-2">
              <Upload className="h-5 w-5 text-indigo-600" />
            </div>
            <CardTitle>Bring Your Own Leads</CardTitle>
            <CardDescription>Upload CSV → validate → enrich → score → generate outreach</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="premium" asChild><Link href="/dashboard/campaigns/new?type=byol">Create campaign</Link></Button>
          </CardContent>
        </Card>
        <Card className="hover:border-violet-200 transition-colors">
          <CardHeader>
            <div className="h-11 w-11 rounded-xl bg-violet-50 flex items-center justify-center mb-2">
              <Wand2 className="h-5 w-5 text-violet-600" />
            </div>
            <CardTitle>Done For You</CardTitle>
            <CardDescription>Define ICP → select criteria → auto-generate prospect lists</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="premium" asChild><Link href="/dashboard/campaigns/new?type=dfy">Create campaign</Link></Button>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-slate-900">Active campaigns</h2>
        <Button variant="outline" size="sm" asChild>
          <Link href="/dashboard/campaigns/new"><Plus className="h-4 w-4" /> New</Link>
        </Button>
      </div>

      <div className="space-y-4">
        {MOCK_CAMPAIGNS.map((c) => (
          <Card key={c.id}>
            <CardContent className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-slate-900">{c.name}</h3>
                  <Badge variant={c.status === "active" ? "success" : "secondary"}>{c.status}</Badge>
                  <Badge variant="outline">{c.type === "byol" ? "BYOL" : "DFY"}</Badge>
                </div>
                <p className="text-sm text-slate-500 mt-1">
                  {c.leadsCount.toLocaleString()} leads · {c.qualifiedCount} qualified · {c.replyRate}% reply rate
                </p>
              </div>
              <Button variant="outline" size="sm">View details</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}
