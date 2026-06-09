import Link from "next/link";
import { PageHero } from "@/components/marketing/page-hero";
import { BLOG_POSTS } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";

export const metadata = { title: "Blog" };

export default function BlogPage() {
  return (
    <>
      <PageHero
        badge="Blog"
        title="Insights for revenue teams"
        description="Guides, playbooks, and trends in AI-powered lead generation."
      />
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block rounded-2xl border border-slate-200 p-6 hover:border-indigo-200 hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-3 mb-2">
                <Badge variant="secondary">{post.category}</Badge>
                <span className="text-sm text-slate-400">{post.date}</span>
              </div>
              <h2 className="text-xl font-semibold text-slate-900">{post.title}</h2>
              <p className="mt-2 text-slate-600">{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
