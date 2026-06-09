import { PageHero } from "@/components/marketing/page-hero";
import { PricingTable } from "@/components/marketing/pricing-table";
import { CtaSection } from "@/components/marketing/cta-section";

export const metadata = { title: "Pricing" };

export default function PricingPage() {
  return (
    <>
      <PageHero
        badge="Pricing"
        title="Plans that scale with your pipeline"
        description="Start free, upgrade as you grow. All plans include a 14-day trial."
      />
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PricingTable />
        </div>
      </section>
      <CtaSection
        title="Need a custom plan?"
        description="Enterprise teams get dedicated support, SSO, and unlimited usage."
        primaryLabel="Contact sales"
        primaryHref="/contact"
      />
    </>
  );
}
