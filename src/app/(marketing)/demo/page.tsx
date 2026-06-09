import Link from "next/link";
import { PageHero } from "@/components/marketing/page-hero";
import { InteractiveDemo } from "@/components/demo/interactive-demo";
import { Button } from "@/components/ui/button";
import { CtaSection } from "@/components/marketing/cta-section";

export const metadata = { title: "Demo" };

export default function DemoPage() {
  return (
    <>
      <PageHero
        badge="Demo"
        title="See it in action"
        description="Experience how Your Next Customers transforms raw leads into qualified, outreach-ready opportunities."
      />
      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <InteractiveDemo />
          <div className="mt-8 text-center">
            <p className="text-slate-600 mb-4">Want the full platform experience?</p>
            <Button variant="premium" asChild>
              <Link href="/signup">Start free trial</Link>
            </Button>
          </div>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
