"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { Upload, CheckCircle2 } from "lucide-react";
import { PageShell } from "@/components/dashboard/page-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";

const BYOL_STEPS = ["Upload CSV", "Validate contacts", "Enrich data", "Score leads", "Generate outreach"];
const DFY_STEPS = ["Define ICP", "Select industries", "Company size", "Geography", "Technologies", "Job titles", "Generate list"];

function NewCampaignContent() {
  const params = useSearchParams();
  const type = params.get("type") ?? "byol";
  const steps = type === "dfy" ? DFY_STEPS : BYOL_STEPS;
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");

  return (
    <PageShell title={type === "dfy" ? "Done For You Campaign" : "Bring Your Own Leads"}>
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Step {step + 1}: {steps[step]}</CardTitle>
          <Progress value={((step + 1) / steps.length) * 100} className="mt-4" />
        </CardHeader>
        <CardContent className="space-y-4">
          {step === 0 && (
            <>
              <div>
                <Label>Campaign name</Label>
                <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Q3 Enterprise Outreach" className="mt-1.5" />
              </div>
              {type === "byol" ? (
                <div className="border-2 border-dashed border-slate-200 rounded-xl p-12 text-center">
                  <Upload className="h-10 w-10 text-indigo-400 mx-auto" />
                  <p className="mt-4 text-slate-600">Drop CSV here or click to upload</p>
                </div>
              ) : (
                <div>
                  <Label>Ideal customer description</Label>
                  <textarea className="mt-1.5 w-full rounded-lg border border-slate-200 p-3 text-sm min-h-[100px]" placeholder="Mid-market B2B SaaS, 50-500 employees..." />
                </div>
              )}
            </>
          )}
          {step > 0 && step < steps.length - 1 && (
            <div className="py-8 text-center text-slate-600">
              <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto mb-4" />
              <p>Processing: {steps[step]}...</p>
            </div>
          )}
          {step === steps.length - 1 && (
            <div className="py-8 text-center">
              <CheckCircle2 className="h-16 w-16 text-emerald-500 mx-auto mb-4" />
              <p className="text-lg font-semibold text-slate-900">Campaign ready!</p>
              <p className="text-slate-500 mt-2">Your prospects have been enriched, scored, and outreach is generated.</p>
            </div>
          )}
          <div className="flex gap-3 pt-4">
            {step > 0 && <Button variant="outline" onClick={() => setStep(step - 1)}>Back</Button>}
            {step < steps.length - 1 ? (
              <Button variant="premium" className="flex-1" onClick={() => setStep(step + 1)} disabled={step === 0 && !name}>
                Continue
              </Button>
            ) : (
              <Button variant="premium" className="flex-1" asChild>
                <a href="/dashboard/campaigns">View campaigns</a>
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </PageShell>
  );
}

export default function NewCampaignPage() {
  return (
    <Suspense fallback={<PageShell title="Loading..."><div /></PageShell>}>
      <NewCampaignContent />
    </Suspense>
  );
}
