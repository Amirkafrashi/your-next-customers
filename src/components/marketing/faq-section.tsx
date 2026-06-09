"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQS = [
  { q: "How does AI lead scoring work?", a: "Our models analyze firmographics, technographics, buying signals, and your historical win/loss data to assign a 0-100 score with explainable factors." },
  { q: "Can I bring my own lead lists?", a: "Yes. Upload CSV files or connect your CRM. We validate, enrich, score, and generate outreach for your existing lists." },
  { q: "What buying signals do you detect?", a: "Hiring activity, funding rounds, leadership changes, technology adoption, website intent, and third-party intent data." },
  { q: "Do you integrate with my CRM?", a: "We integrate with Salesforce, HubSpot, Pipedrive, and more. Enterprise plans include custom integrations." },
  { q: "Is my data secure?", a: "We use enterprise-grade encryption, SOC 2-aligned controls, and never share your data with third parties." },
  { q: "How long does setup take?", a: "Most teams are live within 15 minutes. Onboarding walks you through ICP setup and your first campaign." },
];

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">Frequently asked questions</h2>
        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <div key={i} className="rounded-xl border border-slate-200 overflow-hidden">
              <button
                className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50 transition-colors"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="font-medium text-slate-900">{faq.q}</span>
                <ChevronDown className={cn("h-5 w-5 text-slate-400 transition-transform", open === i && "rotate-180")} />
              </button>
              {open === i && (
                <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed">{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
