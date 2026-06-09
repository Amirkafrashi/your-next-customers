import Link from "next/link";
import { Logo } from "@/components/brand/logo";

export function AuthLayout({ children, title, subtitle }: { children: React.ReactNode; title: string; subtitle?: string }) {
  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-indigo-600 via-violet-600 to-indigo-800 p-12 flex-col justify-between">
        <Logo showText className="[&_span]:text-white [&_span_span]:text-indigo-200" />
        <div>
          <h2 className="text-3xl font-bold text-white">Turn raw leads into your next customers</h2>
          <p className="mt-4 text-indigo-100 text-lg">
            AI-powered enrichment, scoring, and outreach for B2B sales teams.
          </p>
        </div>
        <p className="text-indigo-200 text-sm">Trusted by revenue teams worldwide</p>
      </div>
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-8 py-12">
        <div className="lg:hidden mb-8">
          <Logo />
        </div>
        <div className="mx-auto w-full max-w-md">
          <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
          {subtitle && <p className="mt-2 text-slate-600">{subtitle}</p>}
          <div className="mt-8">{children}</div>
          <p className="mt-8 text-center text-sm text-slate-500">
            <Link href="/" className="hover:text-indigo-600">← Back to home</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
