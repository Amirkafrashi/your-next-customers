import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Badge variant="secondary">{post.category}</Badge>
        <h1 className="mt-4 text-4xl font-bold text-slate-900">{post.title}</h1>
        <p className="mt-2 text-slate-400">{post.date}</p>
        <div className="mt-8 prose prose-slate max-w-none">
          <p className="text-lg text-slate-600">{post.excerpt}</p>
          <p className="mt-6 text-slate-600">
            This is a placeholder blog post. Full content will be added as part of your content strategy.
            Your Next Customers helps B2B teams enrich, score, and convert leads with AI-powered intelligence.
          </p>
        </div>
        <Button variant="outline" className="mt-8" asChild>
          <Link href="/blog">← Back to blog</Link>
        </Button>
      </div>
    </article>
  );
}
