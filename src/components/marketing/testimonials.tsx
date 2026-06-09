"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    quote: "We cut our lead qualification time by 70% and doubled our meeting book rate in the first quarter.",
    author: "Alex Rivera",
    role: "VP Sales",
    company: "TechScale Inc",
  },
  {
    quote: "The AI research summaries alone save our AEs hours per week. Outreach feels genuinely personalized.",
    author: "Jordan Kim",
    role: "Head of Revenue",
    company: "CloudForge",
  },
  {
    quote: "Buying signal detection helped us prioritize accounts we would have missed. Pipeline grew 40%.",
    author: "Sam Patel",
    role: "CRO",
    company: "DataStream",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-slate-50/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900">Trusted by revenue teams</h2>
          <p className="mt-2 text-slate-500">Placeholder testimonials — replace with real customer stories</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.author}
              className="rounded-2xl bg-white border border-slate-200 p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Quote className="h-8 w-8 text-indigo-200" />
              <p className="mt-4 text-slate-700 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white text-sm font-medium">
                  {t.author.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{t.author}</p>
                  <p className="text-xs text-slate-500">{t.role}, {t.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
