import Link from "next/link";
import { PageHero } from "@/components/marketing/page-hero";
import { CtaSection } from "@/components/marketing/cta-section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Building2, LineChart, Users } from "lucide-react";

const SOLUTIONS = [
  {
    icon: Users,
    title: "Sales Development",
    description: "Qualify inbound and outbound leads faster with AI enrichment and scoring.",
    href: "/demo",
  },
  {
    icon: Building2,
    title: "Account-Based Sales",
    description: "Research accounts, detect buying signals, and prioritize high-value targets.",
    href: "/demo",
  },
  {
    icon: LineChart,
    title: "Revenue Operations",
    description: "Unify lead data, improve CRM hygiene, and measure campaign ROI.",
    href: "/demo",
  },
];

export const metadata = { title: "Solutions" };

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        badge="Solutions"
        title="Built for every revenue role"
        description="Whether you're an SDR, AE, or RevOps leader — Your Next Customers fits your workflow."
      />
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6">
          {SOLUTIONS.map((s) => (
            <Card key={s.title} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="h-11 w-11 rounded-xl bg-indigo-50 flex items-center justify-center mb-2">
                  <s.icon className="h-5 w-5 text-indigo-600" />
                </div>
                <CardTitle>{s.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600 mb-4">{s.description}</p>
                <Button variant="ghost" className="p-0 h-auto" asChild>
                  <Link href={s.href}>
                    Learn more <ArrowRight className="h-4 w-4 ml-1" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
      <CtaSection />
    </>
  );
}
