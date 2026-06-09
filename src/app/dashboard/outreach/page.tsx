"use client";

import { PageShell } from "@/components/dashboard/page-shell";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MOCK_OUTREACH, MOCK_LEADS } from "@/lib/mock-data";
import { Mail, MessageSquare, Phone, Share2 } from "lucide-react";

const TYPE_ICONS = { email: Mail, linkedin: Share2, followup: MessageSquare, call: Phone };

export default function OutreachPage() {
  return (
    <PageShell title="Outreach">
      <div className="flex gap-3 mb-6">
        <Button variant="premium">Generate cold email</Button>
        <Button variant="outline">Generate LinkedIn</Button>
        <Button variant="outline">Generate follow-up</Button>
        <Button variant="outline">Generate call script</Button>
      </div>
      <div className="space-y-4">
        {MOCK_OUTREACH.map((msg) => {
          const lead = MOCK_LEADS.find((l) => l.id === msg.leadId);
          const Icon = TYPE_ICONS[msg.type];
          return (
            <Card key={msg.id}>
              <CardContent className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Icon className="h-4 w-4 text-indigo-600" />
                  <Badge variant="outline">{msg.type}</Badge>
                  <span className="text-sm text-slate-500">
                    {lead ? `${lead.firstName} ${lead.lastName} · ${lead.company}` : ""}
                  </span>
                </div>
                {msg.subject && <p className="font-medium text-slate-900 mb-2">{msg.subject}</p>}
                <p className="text-sm text-slate-600 whitespace-pre-line">{msg.body}</p>
                <div className="flex gap-2 mt-4">
                  <Button variant="outline" size="sm">Copy</Button>
                  <Button variant="outline" size="sm">Edit</Button>
                  <Button variant="premium" size="sm">Send</Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </PageShell>
  );
}
