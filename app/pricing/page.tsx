import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import PricingSection from "@/components/PricingSection";
import FAQ from "@/components/FAQ";
import CTASection from "@/components/CTASection";
import { faqs } from "@/lib/data";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple, transparent pricing for Message Tweeet Solutions. Start free, scale as you grow — no long-term contracts required.",
};

const pricingFaqs = faqs.slice(0, 4);

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Simple pricing that scales with you"
        subtitle="Start free for 14 days. Upgrade, downgrade, or cancel anytime — no long-term contracts on Starter or Growth."
      />
      <PricingSection />

      <section className="border-y border-ink-100 bg-ink-50/60 py-16">
        <div className="container-px mx-auto max-w-5xl text-center">
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink-900">
            Need something custom?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-ink-600">
            Enterprise plans include custom contact volumes, dedicated
            infrastructure, and a named success manager.
          </p>
        </div>
      </section>

      <FAQ
        items={pricingFaqs}
        title="Pricing questions"
        subtitle="Can't find what you're looking for? Reach out to our team anytime."
      />

      <CTASection />
    </>
  );
}
