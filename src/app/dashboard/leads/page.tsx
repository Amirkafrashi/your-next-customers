"use client";

import Link from "next/link";
import { PageShell } from "@/components/dashboard/page-shell";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { MOCK_LEADS } from "@/lib/mock-data";
import { Search } from "lucide-react";

export default function LeadsPage() {
  return (
    <PageShell title="Leads">
      <div className="mb-6 relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <Input placeholder="Search leads..." className="pl-9" />
      </div>
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="text-left p-4 font-medium text-slate-600">Name</th>
              <th className="text-left p-4 font-medium text-slate-600 hidden md:table-cell">Company</th>
              <th className="text-left p-4 font-medium text-slate-600 hidden lg:table-cell">Title</th>
              <th className="text-left p-4 font-medium text-slate-600">Score</th>
              <th className="text-left p-4 font-medium text-slate-600">Status</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_LEADS.map((lead) => (
              <tr key={lead.id} className="border-b border-slate-100 hover:bg-slate-50">
                <td className="p-4">
                  <Link href={`/dashboard/leads/${lead.id}`} className="font-medium text-indigo-600 hover:underline">
                    {lead.firstName} {lead.lastName}
                  </Link>
                  <p className="text-xs text-slate-400 md:hidden">{lead.company}</p>
                </td>
                <td className="p-4 text-slate-600 hidden md:table-cell">{lead.company}</td>
                <td className="p-4 text-slate-600 hidden lg:table-cell">{lead.title}</td>
                <td className="p-4"><Badge variant={lead.score >= 85 ? "success" : "default"}>{lead.score}</Badge></td>
                <td className="p-4"><Badge variant="outline">{lead.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageShell>
  );
}
