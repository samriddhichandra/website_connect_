import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import BlogList from "@/components/BlogList";
import CTASection from "@/components/CTASection";
import { blogPosts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog & Resources",
  description:
    "Guides, playbooks, and insights on lead generation, SMS, WhatsApp, RCS, SEO, and social media optimization from the Message Tweeet Solutions team.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Growth marketing playbooks and insights"
        subtitle="Practical guides on lead generation, messaging, and organic growth from the team building Message Tweeet Solutions."
      />

      <section className="section-y pt-0">
        <div className="container-px mx-auto max-w-7xl">
          <BlogList posts={blogPosts} />
        </div>
      </section>

      <CTASection
        title="Put these playbooks into action"
        subtitle="See how Message Tweeet Solutions helps you execute on everything you just read — in one connected platform."
      />
    </>
  );
}
