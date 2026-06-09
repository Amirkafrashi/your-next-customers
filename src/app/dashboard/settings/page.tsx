"use client";

import { PageShell } from "@/components/dashboard/page-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/lib/auth-store";

export default function SettingsPage() {
  const { user } = useAuthStore();

  return (
    <PageShell title="Settings">
      <div className="max-w-2xl space-y-6">
        <Card>
          <CardHeader><CardTitle>Profile</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Full name</Label>
              <Input defaultValue={user?.name ?? ""} className="mt-1.5" />
            </div>
            <div>
              <Label>Email</Label>
              <Input defaultValue={user?.email ?? ""} className="mt-1.5" disabled />
            </div>
            <div>
              <Label>Company</Label>
              <Input defaultValue={user?.company ?? ""} className="mt-1.5" />
            </div>
            <Button variant="premium">Save changes</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>ICP Settings</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Ideal customer profile</Label>
              <textarea
                className="mt-1.5 w-full rounded-lg border border-slate-200 p-3 text-sm min-h-[100px]"
                defaultValue={user?.onboarding?.idealCustomer ?? ""}
              />
            </div>
            <Button variant="outline">Update ICP</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Billing</CardTitle></CardHeader>
          <CardContent>
            <p className="text-sm text-slate-600">Current plan: <strong>Professional</strong></p>
            <Button variant="outline" className="mt-4" asChild>
              <a href="/pricing">Manage subscription</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    </PageShell>
  );
}
