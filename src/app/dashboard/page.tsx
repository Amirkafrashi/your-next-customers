"use client";

import Link from "next/link";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { Users, Target, Radio, Send, DollarSign, TrendingUp } from "lucide-react";
import { PageShell } from "@/components/dashboard/page-shell";
import { StatCard } from "@/components/dashboard/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DASHBOARD_STATS, MOCK_CAMPAIGNS, MOCK_LEADS } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

const CHART_DATA = [
  { month: "Jan", leads: 420, qualified: 120 },
  { month: "Feb", leads: 580, qualified: 165 },
  { month: "Mar", leads: 720, qualified: 210 },
  { month: "Apr", leads: 890, qualified: 280 },
  { month: "May", leads: 1100, qualified: 340 },
  { month: "Jun", leads: 1250, qualified: 392 },
];

export default function DashboardPage() {
  return (
    <PageShell title="Dashboard">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard title="Total Leads" value={DASHBOARD_STATS.totalLeads.toLocaleString()} change="+12% vs last month" icon={Users} />
        <StatCard title="Qualified Leads" value={DASHBOARD_STATS.qualifiedLeads.toLocaleString()} change="+24%" icon={Target} />
        <StatCard title="ICP Match Rate" value={`${DASHBOARD_STATS.icpMatchRate}%`} change="+5.2%" icon={TrendingUp} />
        <StatCard title="Buying Signals" value={String(DASHBOARD_STATS.buyingSignals)} change="+18 new" icon={Radio} />
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard title="Outreach Ready" value={String(DASHBOARD_STATS.outreachReady)} change="634 leads" icon={Send} />
        <StatCard title="Pipeline Value" value={formatCurrency(DASHBOARD_STATS.pipelineValue)} change="+8%" icon={DollarSign} />
        <StatCard title="Conversion Rate" value={`${DASHBOARD_STATS.conversionRate}%`} change="+2.1%" icon={Target} />
        <StatCard title="Campaign Performance" value={`${DASHBOARD_STATS.campaignPerformance}%`} change="Reply rate" icon={TrendingUp} />
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader><CardTitle>Lead pipeline trend</CardTitle></CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={CHART_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="leads" stackId="1" stroke="#6366f1" fill="#6366f1" fillOpacity={0.2} />
                <Area type="monotone" dataKey="qualified" stackId="2" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.4} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Campaign performance</CardTitle></CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_CAMPAIGNS.filter((c) => c.status === "active")}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="replyRate" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Top leads</CardTitle>
          <Button variant="ghost" size="sm" asChild><Link href="/dashboard/leads">View all</Link></Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {MOCK_LEADS.slice(0, 5).map((lead) => (
              <Link key={lead.id} href={`/dashboard/leads/${lead.id}`} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-100">
                <div>
                  <p className="font-medium text-slate-900">{lead.firstName} {lead.lastName}</p>
                  <p className="text-sm text-slate-500">{lead.title} · {lead.company}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant={lead.score >= 85 ? "success" : "default"}>Score {lead.score}</Badge>
                  <Badge variant="outline">{lead.status}</Badge>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </PageShell>
  );
}
