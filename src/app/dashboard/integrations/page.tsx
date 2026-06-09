"use client";

import { PageShell } from "@/components/dashboard/page-shell";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const INTEGRATIONS = [
  { name: "Salesforce", status: "connected", category: "CRM" },
  { name: "HubSpot", status: "available", category: "CRM" },
  { name: "Pipedrive", status: "available", category: "CRM" },
  { name: "Outreach", status: "available", category: "Sales Engagement" },
  { name: "Apollo", status: "connected", category: "Data" },
  { name: "LinkedIn Sales Nav", status: "available", category: "Social" },
  { name: "Slack", status: "available", category: "Notifications" },
  { name: "Zapier", status: "available", category: "Automation" },
];

export default function IntegrationsPage() {
  return (
    <PageShell title="Integrations">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {INTEGRATIONS.map((int) => (
          <Card key={int.name}>
            <CardContent className="p-5 flex items-center justify-between">
              <div>
                <h3 className="font-medium text-slate-900">{int.name}</h3>
                <Badge variant="outline" className="mt-1">{int.category}</Badge>
              </div>
              {int.status === "connected" ? (
                <Badge variant="success">Connected</Badge>
              ) : (
                <Button variant="outline" size="sm">Connect</Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}
