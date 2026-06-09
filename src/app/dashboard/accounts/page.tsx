"use client";

import { PageShell } from "@/components/dashboard/page-shell";
import { Badge } from "@/components/ui/badge";
import { MOCK_ACCOUNTS } from "@/lib/mock-data";

export default function AccountsPage() {
  return (
    <PageShell title="Accounts">
      <div className="grid md:grid-cols-2 gap-4">
        {MOCK_ACCOUNTS.map((acc) => (
          <div key={acc.id} className="rounded-xl border border-slate-200 bg-white p-5 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-slate-900">{acc.name}</h3>
                <p className="text-sm text-slate-500">{acc.domain}</p>
              </div>
              <Badge variant={acc.score >= 85 ? "success" : "default"}>{acc.score}</Badge>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
              <div><span className="text-slate-500">Industry:</span> {acc.industry}</div>
              <div><span className="text-slate-500">Employees:</span> {acc.employees}</div>
              <div><span className="text-slate-500">Revenue:</span> {acc.revenue}</div>
              <div><span className="text-slate-500">Leads:</span> {acc.leadsCount}</div>
            </div>
            {acc.funding && <Badge variant="warning" className="mt-3">{acc.funding}</Badge>}
            <div className="mt-3 flex flex-wrap gap-1">
              {acc.techStack.map((t) => (
                <Badge key={t} variant="outline" className="text-xs">{t}</Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
