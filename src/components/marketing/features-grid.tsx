"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Building2,
  Mail,
  Radar,
  Target,
  TrendingUp,
  UserCheck,
  Zap,
  BarChart3,
} from "lucide-react";

const FEATURES = [
  { icon: Building2, title: "Lead Enrichment", description: "Automatically enrich contacts and companies with firmographic, technographic, and social data." },
  { icon: Brain, title: "Company Research", description: "AI-generated account summaries with competitive intelligence and growth indicators." },
  { icon: Radar, title: "Buying Signal Detection", description: "Surface hiring, funding, tech changes, and intent signals in real time." },
  { icon: Target, title: "AI Lead Scoring", description: "Prioritize prospects with ML-powered scoring based on your ICP and historical wins." },
  { icon: UserCheck, title: "ICP Matching", description: "Match every lead against your ideal customer profile with explainable fit scores." },
  { icon: Zap, title: "Contact Validation", description: "Verify emails and phone numbers to reduce bounce rates and protect sender reputation." },
  { icon: Mail, title: "Personalized Outreach", description: "Generate cold emails, LinkedIn messages, and follow-ups grounded in prospect research." },
  { icon: BarChart3, title: "Campaign Intelligence", description: "Track performance across campaigns with reply rates, pipeline value, and conversion metrics." },
  { icon: TrendingUp, title: "Account Prioritization", description: "Rank accounts by opportunity score and focus your team on highest-value targets." },
];

export function FeaturesGrid() {
  return (
    <section className="py-24 bg-slate-50/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Everything you need to qualify and convert
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            From raw CSV to outreach-ready prospects — one AI-powered platform.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={feature.title}
              className="group rounded-2xl border border-slate-200/80 bg-white p-6 hover:shadow-lg hover:shadow-indigo-500/5 hover:border-indigo-200 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <div className="h-11 w-11 rounded-xl bg-indigo-50 flex items-center justify-center group-hover:bg-indigo-100 transition-colors">
                <feature.icon className="h-5 w-5 text-indigo-600" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{feature.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
