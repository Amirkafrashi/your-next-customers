"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatCurrency } from "@/lib/utils";

/** Placeholder ROI calculator for marketing page */
export function RoiCalculator() {
  const [leads, setLeads] = useState(1000);
  const [conversion, setConversion] = useState(2);
  const [dealSize, setDealSize] = useState(25000);

  const currentRevenue = leads * (conversion / 100) * dealSize;
  const improvedConversion = conversion * 1.4;
  const projectedRevenue = leads * (improvedConversion / 100) * dealSize;
  const uplift = projectedRevenue - currentRevenue;

  return (
    <section className="py-24 bg-slate-50/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900">Calculate your ROI</h2>
          <p className="mt-2 text-slate-500">Placeholder calculator — adjust inputs to see projected impact</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Your inputs</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Monthly leads processed</Label>
                <Input type="number" value={leads} onChange={(e) => setLeads(Number(e.target.value))} className="mt-1.5" />
              </div>
              <div>
                <Label>Current conversion rate (%)</Label>
                <Input type="number" value={conversion} onChange={(e) => setConversion(Number(e.target.value))} className="mt-1.5" />
              </div>
              <div>
                <Label>Average deal size ($)</Label>
                <Input type="number" value={dealSize} onChange={(e) => setDealSize(Number(e.target.value))} className="mt-1.5" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-indigo-600 to-violet-700 text-white border-0">
            <CardHeader>
              <CardTitle className="text-white">Projected impact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <p className="text-indigo-200 text-sm">Current monthly pipeline</p>
                <p className="text-3xl font-bold mt-1">{formatCurrency(currentRevenue)}</p>
              </div>
              <div>
                <p className="text-indigo-200 text-sm">With Your Next Customers (+40% conversion)</p>
                <p className="text-3xl font-bold mt-1">{formatCurrency(projectedRevenue)}</p>
              </div>
              <div className="pt-4 border-t border-white/20">
                <p className="text-indigo-200 text-sm">Estimated monthly uplift</p>
                <p className="text-4xl font-bold mt-1 text-cyan-300">+{formatCurrency(uplift)}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
