"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { useAuthStore } from "@/lib/auth-store";
import type { OnboardingData } from "@/types";

const STEPS = [
  { key: "companyName", label: "What is your company name?", type: "text", placeholder: "Acme Inc" },
  { key: "industry", label: "What industry are you in?", type: "text", placeholder: "SaaS, FinTech, Healthcare..." },
  { key: "role", label: "What is your role?", type: "text", placeholder: "VP Sales, SDR Manager..." },
  { key: "teamSize", label: "What is your team size?", type: "select", options: ["1-5", "6-15", "16-50", "51-200", "200+"] },
  { key: "selling", label: "What are you selling?", type: "text", placeholder: "B2B software, services..." },
  { key: "idealCustomer", label: "Who is your ideal customer?", type: "textarea", placeholder: "Mid-market SaaS companies with 50-500 employees..." },
  { key: "markets", label: "Which markets do you target?", type: "text", placeholder: "North America, EMEA..." },
  { key: "dealSize", label: "What is your average deal size?", type: "select", options: ["<$10K", "$10K-$50K", "$50K-$100K", "$100K+"] },
  { key: "channels", label: "What outreach channels do you use?", type: "text", placeholder: "Email, LinkedIn, Phone..." },
  { key: "crm", label: "What CRM do you use?", type: "select", options: ["Salesforce", "HubSpot", "Pipedrive", "Other", "None"] },
] as const;

export default function OnboardingPage() {
  const router = useRouter();
  const { completeOnboarding } = useAuthStore();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Record<string, string>>({});

  const current = STEPS[step];
  const progress = ((step + 1) / STEPS.length) * 100;

  const handleNext = () => {
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      const onboarding: OnboardingData = {
        companyName: data.companyName ?? "",
        industry: data.industry ?? "",
        role: data.role ?? "",
        teamSize: data.teamSize ?? "",
        selling: data.selling ?? "",
        idealCustomer: data.idealCustomer ?? "",
        markets: (data.markets ?? "").split(",").map((m) => m.trim()),
        dealSize: data.dealSize ?? "",
        channels: (data.channels ?? "").split(",").map((c) => c.trim()),
        crm: data.crm ?? "",
      };
      completeOnboarding(onboarding);
      router.push("/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="border-b border-slate-200 bg-white px-6 py-4">
        <Logo />
      </header>
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-lg">
          <div className="mb-8">
            <p className="text-sm text-slate-500 mb-2">Step {step + 1} of {STEPS.length}</p>
            <Progress value={progress} />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">{current.label}</h1>
          <div className="mt-6">
            {current.type === "select" ? (
              <div className="grid grid-cols-2 gap-3">
                {current.options?.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className={`rounded-xl border p-4 text-left text-sm font-medium transition-colors ${
                      data[current.key] === opt
                        ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                    onClick={() => setData({ ...data, [current.key]: opt })}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            ) : current.type === "textarea" ? (
              <textarea
                className="w-full rounded-lg border border-slate-200 p-3 text-sm min-h-[120px] focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder={current.placeholder}
                value={data[current.key] ?? ""}
                onChange={(e) => setData({ ...data, [current.key]: e.target.value })}
              />
            ) : (
              <>
                <Label className="sr-only">{current.label}</Label>
                <Input
                  placeholder={current.placeholder}
                  value={data[current.key] ?? ""}
                  onChange={(e) => setData({ ...data, [current.key]: e.target.value })}
                />
              </>
            )}
          </div>
          <div className="mt-8 flex gap-3">
            {step > 0 && (
              <Button variant="outline" onClick={() => setStep(step - 1)}>Back</Button>
            )}
            <Button
              variant="premium"
              className="flex-1"
              onClick={handleNext}
              disabled={!data[current.key]}
            >
              {step === STEPS.length - 1 ? "Complete setup" : "Continue"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
