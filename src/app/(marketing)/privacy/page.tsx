import { PageHero } from "@/components/marketing/page-hero";

export const metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" description="Last updated: June 2026" />
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-slate-600 space-y-6 leading-relaxed">
          <p>Your Next Customers (&quot;we&quot;, &quot;us&quot;) respects your privacy. This policy describes how we collect, use, and protect your information.</p>
          <h2 className="text-xl font-semibold text-slate-900">Information we collect</h2>
          <p>We collect account information, usage data, and lead data you upload to our platform for processing.</p>
          <h2 className="text-xl font-semibold text-slate-900">How we use data</h2>
          <p>Data is used to provide enrichment, scoring, and outreach services. We do not sell your data to third parties.</p>
          <h2 className="text-xl font-semibold text-slate-900">Contact</h2>
          <p>For privacy inquiries, contact us at privacy@yournextcustomers.com.</p>
        </div>
      </section>
    </>
  );
}
