import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import Industries from "@/components/Industries";
import HowItWorks from "@/components/HowItWorks";
import CTASection from "@/components/CTASection";
import { products } from "@/lib/data";
import { Icon } from "@/components/icon-map";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "See how Message Tweeet Solutions solves lead generation, customer engagement, and organic growth for teams of every size.",
};

const solutions = [
  {
    title: "Fill your pipeline",
    description:
      "Capture and qualify leads across every channel, then route them to the right rep instantly.",
    productSlugs: ["lead-generation"],
  },
  {
    title: "Engage in real time",
    description:
      "Reach customers with SMS, WhatsApp, and RCS — the channels with the highest open rates available.",
    productSlugs: ["sms-marketing", "whatsapp-marketing", "rcs-messaging"],
  },
  {
    title: "Grow organic reach",
    description:
      "Improve rankings and social engagement with unified SEO and social optimization tooling.",
    productSlugs: ["seo", "smo"],
  },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Solve the whole funnel, not just one channel"
        subtitle="Message Tweeet Solutions groups its products into solutions that solve real growth problems — from filling your pipeline to scaling organic reach."
      />

      <section className="section-y pt-0">
        <div className="container-px mx-auto max-w-7xl space-y-6">
          {solutions.map((solution) => (
            <div
              key={solution.title}
              className="rounded-3xl border border-ink-100 bg-white p-8 sm:p-10"
            >
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                <div className="max-w-lg">
                  <h2 className="font-display text-2xl font-bold tracking-tight text-ink-900">
                    {solution.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-ink-600">
                    {solution.description}
                  </p>
                </div>
                <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-3">
                  {solution.productSlugs.map((slug) => {
                    const product = products.find((p) => p.slug === slug)!;
                    return (
                      <Link
                        key={slug}
                        href={`/products/${slug}`}
                        className="group flex items-center gap-3 rounded-xl border border-ink-100 p-4 transition-colors hover:border-brand-200 hover:bg-brand-50/40"
                      >
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${product.gradient} text-white`}
                        >
                          <Icon name={product.icon} className="h-4 w-4" />
                        </span>
                        <span className="flex-1 text-sm font-semibold text-ink-800">
                          {product.shortName}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-ink-300 transition-colors group-hover:text-brand-500" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Industries />
      <HowItWorks />
      <CTASection />
    </>
  );
}
