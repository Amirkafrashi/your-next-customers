"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PRICING_TIERS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function PricingTable() {
  const [annual, setAnnual] = useState(true);

  return (
    <div>
      <div className="flex items-center justify-center gap-3 mb-12">
        <span className={cn("text-sm font-medium", !annual && "text-slate-900")}>Monthly</span>
        <button
          className={cn(
            "relative w-14 h-7 rounded-full transition-colors",
            annual ? "bg-indigo-600" : "bg-slate-200"
          )}
          onClick={() => setAnnual(!annual)}
          aria-label="Toggle billing period"
        >
          <span
            className={cn(
              "absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-transform",
              annual ? "translate-x-7" : "translate-x-0.5"
            )}
          />
        </button>
        <span className={cn("text-sm font-medium", annual && "text-slate-900")}>
          Annual <Badge variant="success" className="ml-1">Save 20%</Badge>
        </span>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {PRICING_TIERS.map((tier) => (
          <div
            key={tier.id}
            className={cn(
              "rounded-2xl border p-6 flex flex-col",
              tier.highlighted
                ? "border-indigo-300 bg-indigo-50/30 shadow-lg shadow-indigo-500/10 ring-2 ring-indigo-500"
                : "border-slate-200 bg-white"
            )}
          >
            {tier.highlighted && (
              <Badge className="self-start mb-3">Most popular</Badge>
            )}
            <h3 className="text-xl font-bold text-slate-900">{tier.name}</h3>
            <p className="mt-2 text-sm text-slate-600 flex-1">{tier.description}</p>
            <div className="mt-6 mb-6">
              {tier.monthly ? (
                <>
                  <span className="text-4xl font-bold text-slate-900">
                    ${annual ? tier.annual : tier.monthly}
                  </span>
                  <span className="text-slate-500 text-sm">/month</span>
                  {annual && <p className="text-xs text-slate-400 mt-1">Billed annually</p>}
                </>
              ) : (
                <span className="text-3xl font-bold text-slate-900">Custom</span>
              )}
            </div>
            <ul className="space-y-3 mb-8">
              {tier.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-slate-600">
                  <Check className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
                  {f}
                </li>
              ))}
            </ul>
            <Button
              variant={tier.highlighted ? "premium" : "outline"}
              className="w-full mt-auto"
              asChild
            >
              <Link href={tier.id === "enterprise" ? "/contact" : "/signup"}>
                {tier.id === "enterprise" ? "Contact sales" : "Start free trial"}
              </Link>
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
