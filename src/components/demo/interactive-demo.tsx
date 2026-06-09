"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload,
  Brain,
  Building2,
  Radio,
  Target,
  Users,
  Mail,
  CheckCircle2,
  FileSpreadsheet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { DEMO_PROSPECTS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const STEPS = [
  { id: 1, label: "Upload CSV", icon: Upload },
  { id: 2, label: "AI Analysis", icon: Brain },
  { id: 3, label: "Enrichment", icon: Building2 },
  { id: 4, label: "Buying Signals", icon: Radio },
  { id: 5, label: "Lead Scoring", icon: Target },
  { id: 6, label: "Top Prospects", icon: Users },
  { id: 7, label: "Outreach", icon: Mail },
];

export function InteractiveDemo() {
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);

  const runDemo = async () => {
    setRunning(true);
    setStep(0);
    for (let i = 0; i <= 6; i++) {
      setStep(i);
      await new Promise((r) => setTimeout(r, 1800));
    }
    setRunning(false);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-xl overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 bg-slate-50 border-b border-slate-100">
        <h3 className="font-semibold text-slate-900">Interactive Product Demo</h3>
        <Button variant="premium" size="sm" onClick={runDemo} disabled={running}>
          {running ? "Running..." : "Start demo"}
        </Button>
      </div>

      <div className="p-6">
        <div className="flex gap-2 overflow-x-auto pb-4 mb-6">
          {STEPS.map((s, i) => (
            <div
              key={s.id}
              className={cn(
                "flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors",
                i <= step ? "bg-indigo-100 text-indigo-700" : "bg-slate-100 text-slate-400"
              )}
            >
              <s.icon className="h-3.5 w-3.5" />
              {s.label}
              {i < step && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />}
            </div>
          ))}
        </div>

        <div className="min-h-[320px] rounded-xl bg-slate-50 border border-slate-100 p-6">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div key="s0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center py-12">
                <FileSpreadsheet className="h-16 w-16 text-indigo-400 mx-auto" />
                <p className="mt-4 text-slate-600">Drop your CSV here or click to upload</p>
                <p className="text-sm text-slate-400 mt-2">prospects_q2_2026.csv · 1,250 rows</p>
              </motion.div>
            )}
            {step === 1 && (
              <motion.div key="s1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <p className="text-sm font-medium text-slate-700 mb-4">AI analyzing 1,250 prospects...</p>
                <Progress value={78} className="mb-4" />
                <div className="space-y-2 text-sm text-slate-500">
                  <p>✓ Parsing contact fields</p>
                  <p>✓ Identifying companies</p>
                  <p className="text-indigo-600">→ Matching against ICP criteria...</p>
                </div>
              </motion.div>
            )}
            {step === 2 && (
              <motion.div key="s2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <p className="text-sm font-medium text-slate-700 mb-4">Enriching companies & contacts</p>
                <div className="grid grid-cols-3 gap-3">
                  {["Firmographics", "Technographics", "Social profiles"].map((item) => (
                    <div key={item} className="rounded-lg bg-white border p-3 text-center">
                      <CheckCircle2 className="h-5 w-5 text-emerald-500 mx-auto" />
                      <p className="text-xs mt-2 text-slate-600">{item}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
            {step === 3 && (
              <motion.div key="s3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <p className="text-sm font-medium text-slate-700 mb-4">Buying signals detected</p>
                <div className="space-y-2">
                  {["Series C funding — Acme Fintech", "12 SDR roles posted — CloudStack", "New CCO hired — HealthPulse AI"].map((sig) => (
                    <div key={sig} className="flex items-center gap-2 rounded-lg bg-white border p-3 text-sm">
                      <Radio className="h-4 w-4 text-amber-500" />
                      {sig}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
            {step === 4 && (
              <motion.div key="s4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <p className="text-sm font-medium text-slate-700 mb-4">Lead scores calculated</p>
                <div className="space-y-3">
                  {DEMO_PROSPECTS.map((p) => (
                    <div key={p.name} className="flex items-center justify-between rounded-lg bg-white border p-3">
                      <div>
                        <p className="text-sm font-medium">{p.name}</p>
                        <p className="text-xs text-slate-500">{p.company}</p>
                      </div>
                      <Badge variant={p.score >= 90 ? "success" : "default"}>{p.score}</Badge>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
            {step === 5 && (
              <motion.div key="s5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <p className="text-sm font-medium text-slate-700 mb-4">Top recommended prospects</p>
                <div className="grid sm:grid-cols-2 gap-3">
                  {DEMO_PROSPECTS.slice(0, 4).map((p, i) => (
                    <div key={p.name} className="rounded-lg bg-white border p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium text-slate-900">{p.name}</p>
                          <p className="text-sm text-slate-500">{p.company}</p>
                        </div>
                        <span className="text-lg font-bold text-indigo-600">#{i + 1}</span>
                      </div>
                      <Badge variant="warning" className="mt-2">{p.signal}</Badge>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
            {step === 6 && (
              <motion.div key="s6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <p className="text-sm font-medium text-slate-700 mb-4">Personalized outreach generated</p>
                <div className="rounded-lg bg-white border p-4 text-sm text-slate-600 leading-relaxed">
                  <p className="font-medium text-slate-900 mb-2">Subject: Congrats on the Series C — scaling outbound at Acme Fintech</p>
                  <p>Hi Sarah, congrats on Acme Fintech&apos;s $85M Series C. I noticed you&apos;re scaling the SDR team — we help revenue teams turn raw leads into scored, outreach-ready opportunities...</p>
                </div>
              </motion.div>
            )}
            {step < 0 && (
              <motion.div key="idle" className="text-center py-16 text-slate-400">
                Click &ldquo;Start demo&rdquo; to see the workflow
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
