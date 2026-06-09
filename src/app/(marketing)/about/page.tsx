import { PageHero } from "@/components/marketing/page-hero";
import { CtaSection } from "@/components/marketing/cta-section";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        badge="About"
        title="Built for B2B revenue teams"
        description="Your Next Customers helps sales organizations turn lead data into pipeline with AI-powered intelligence."
      />
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 prose prose-slate">
          <p className="text-lg text-slate-600 leading-relaxed">
            We believe every B2B sales team deserves enterprise-grade lead intelligence — without
            enterprise complexity. Your Next Customers combines enrichment, research, scoring, and
            outreach generation into one AI-first platform.
          </p>
          <p className="mt-6 text-slate-600 leading-relaxed">
            Founded with a mission to help revenue teams focus on conversations that matter, we&apos;re
            building the future of outbound sales — where AI handles the research and reps close the deals.
          </p>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
