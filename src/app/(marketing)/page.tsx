import { Hero } from "@/components/marketing/hero";
import { FeaturesGrid } from "@/components/marketing/features-grid";
import { WorkflowSection } from "@/components/marketing/workflow-section";
import { Testimonials } from "@/components/marketing/testimonials";
import { RoiCalculator } from "@/components/marketing/roi-calculator";
import { FaqSection } from "@/components/marketing/faq-section";
import { CtaSection } from "@/components/marketing/cta-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturesGrid />
      <WorkflowSection />
      <Testimonials />
      <RoiCalculator />
      <FaqSection />
      <CtaSection />
    </>
  );
}
