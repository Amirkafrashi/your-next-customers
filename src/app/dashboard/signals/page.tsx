"use client";

import { PageShell } from "@/components/dashboard/page-shell";
import { Badge } from "@/components/ui/badge";
import { MOCK_LEADS } from "@/lib/mock-data";
import { Radio } from "lucide-react";

const allSignals = MOCK_LEADS.flatMap((lead) =>
  lead.signals.map((s) => ({ ...s, leadName: `${lead.firstName} ${lead.lastName}`, company: lead.company }))
);

export default function SignalsPage() {
  return (
    <PageShell title="Buying Signals">
      <div className="space-y-3">
        {allSignals.map((s) => (
          <div key={s.id} className="flex gap-4 rounded-xl border border-slate-200 bg-white p-4">
            <div className="h-10 w-10 rounded-lg bg-amber-50 flex items-center justify-center shrink-0">
              <Radio className="h-5 w-5 text-amber-600" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-medium text-slate-900">{s.title}</h3>
                <Badge variant={s.strength === "high" ? "warning" : "secondary"}>{s.strength}</Badge>
                <Badge variant="outline">{s.type}</Badge>
              </div>
              <p className="text-sm text-slate-600 mt-1">{s.description}</p>
              <p className="text-xs text-slate-400 mt-2">{s.leadName} · {s.company} · {s.detectedAt}</p>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
