import { PageHero } from "@/components/marketing/page-hero";
import { FeaturesGrid } from "@/components/marketing/features-grid";
import { WorkflowSection } from "@/components/marketing/workflow-section";
import { CtaSection } from "@/components/marketing/cta-section";

export const metadata = { title: "Product" };

export default function ProductPage() {
  return (
    <>
      <PageHero
        badge="Platform"
        title="AI-powered lead intelligence"
        description="Enrich, research, score, and convert — everything B2B sales teams need in one platform."
      />
      <FeaturesGrid />
      <WorkflowSection />
      <CtaSection />
    </>
  );
}
