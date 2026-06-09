import { PageHero } from "@/components/marketing/page-hero";
import { CtaSection } from "@/components/marketing/cta-section";
import { Badge } from "@/components/ui/badge";

const INDUSTRIES = [
  { name: "SaaS & Technology", signals: "Product launches, funding, hiring" },
  { name: "Financial Services", signals: "Regulatory changes, expansion" },
  { name: "Healthcare", signals: "Leadership changes, partnerships" },
  { name: "Manufacturing", signals: "Supply chain, digital transformation" },
  { name: "Professional Services", signals: "Client wins, team growth" },
  { name: "Retail & E-commerce", signals: "Seasonal demand, tech stack" },
];

export const metadata = { title: "Industries" };

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        badge="Industries"
        title="Vertical-specific intelligence"
        description="Pre-built ICP templates and signal models tuned for your industry."
      />
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES.map((ind) => (
            <div key={ind.name} className="rounded-2xl border border-slate-200 p-6 hover:border-indigo-200 transition-colors">
              <h3 className="text-lg font-semibold text-slate-900">{ind.name}</h3>
              <p className="mt-2 text-sm text-slate-600">Key signals: {ind.signals}</p>
              <Badge variant="secondary" className="mt-4">ICP template included</Badge>
            </div>
          ))}
        </div>
      </section>
      <CtaSection />
    </>
  );
}
