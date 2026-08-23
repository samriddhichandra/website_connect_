import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock } from "lucide-react";
import { blogPosts } from "@/lib/data";
import CTASection from "@/components/CTASection";

interface BlogPostPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: BlogPostPageProps): Metadata {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <article className="section-y pt-16">
        <div className="container-px mx-auto max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to resources
          </Link>

          <div className="mt-6 flex items-center gap-3">
            <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-semibold text-brand-700">
              {post.category}
            </span>
            <span className="flex items-center gap-1 text-xs text-ink-400">
              <Clock className="h-3 w-3" />
              {post.readTime}
            </span>
          </div>

          <h1 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-ink-900 sm:text-4xl">
            {post.title}
          </h1>

          <div className="mt-6 flex items-center gap-3 border-y border-ink-100 py-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-accent-500 text-xs font-bold text-white">
              {post.author
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </span>
            <div>
              <p className="text-sm font-semibold text-ink-900">
                {post.author}
              </p>
              <p className="text-xs text-ink-500">{post.date}</p>
            </div>
          </div>

          <div className="mt-10 space-y-6">
            {post.content.map((paragraph, i) => (
              <p
                key={i}
                className="text-base leading-relaxed text-ink-700"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </article>

      <section className="border-t border-ink-100 py-16">
        <div className="container-px mx-auto max-w-7xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink-900">
            More from the blog
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {related.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="group flex flex-col rounded-2xl border border-ink-100 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-soft"
              >
                <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-semibold text-brand-700 w-fit">
                  {p.category}
                </span>
                <h3 className="mt-3 font-display text-base font-bold leading-snug text-ink-900">
                  {p.title}
                </h3>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
                  Read more
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
