import { PageHero } from "@/components/marketing/page-hero";

export const metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <>
      <PageHero title="Terms of Service" description="Last updated: June 2026" />
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-slate-600 space-y-6 leading-relaxed">
          <p>By using Your Next Customers, you agree to these terms.</p>
          <h2 className="text-xl font-semibold text-slate-900">Service</h2>
          <p>We provide AI-powered lead intelligence and outreach tools on a subscription basis.</p>
          <h2 className="text-xl font-semibold text-slate-900">Acceptable use</h2>
          <p>You agree to use the platform in compliance with applicable laws and anti-spam regulations.</p>
          <h2 className="text-xl font-semibold text-slate-900">Contact</h2>
          <p>For legal inquiries, contact legal@yournextcustomers.com.</p>
        </div>
      </section>
    </>
  );
}
