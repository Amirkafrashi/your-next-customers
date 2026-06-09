"use client";

import { motion } from "framer-motion";
import { Upload, Search, Sparkles, Radio, Target, Send } from "lucide-react";

const STEPS = [
  { icon: Upload, title: "Upload leads", description: "Import CSV or connect your CRM" },
  { icon: Search, title: "Enrich & research", description: "AI enriches contacts and researches accounts" },
  { icon: Radio, title: "Detect signals", description: "Buying intent and trigger events surfaced" },
  { icon: Target, title: "Score & prioritize", description: "ICP matching and lead scoring applied" },
  { icon: Sparkles, title: "Generate outreach", description: "Personalized messages for every prospect" },
  { icon: Send, title: "Launch campaigns", description: "Export to your sales engagement tools" },
];

export function WorkflowSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            From raw leads to revenue
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            A streamlined workflow that turns data into pipeline.
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-200 via-violet-200 to-cyan-200 -translate-y-1/2" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-6">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.title}
                className="relative text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="mx-auto h-14 w-14 rounded-2xl bg-white border-2 border-indigo-200 flex items-center justify-center shadow-sm relative z-10">
                  <step.icon className="h-6 w-6 text-indigo-600" />
                </div>
                <h3 className="mt-4 text-sm font-semibold text-slate-900">{step.title}</h3>
                <p className="mt-1 text-xs text-slate-500">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
