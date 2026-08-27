import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";
import { products } from "@/lib/data";
import { Icon } from "@/components/icon-map";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore Message Tweeet Solutions' full suite: Lead Generation, SMS, WhatsApp, RCS Messaging, SEO, and Social Media Optimization.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our products"
        title="Every growth channel, built to work together"
        subtitle="Six connected products that share the same contacts, automations, and analytics — so your team never has to switch tools or re-enter data."
      />

      <section className="section-y pt-0">
        <div className="container-px mx-auto max-w-7xl space-y-6">
          {products.map((product, i) => (
            <div
              key={product.slug}
              className={`grid grid-cols-1 items-center gap-10 rounded-3xl border border-ink-100 p-8 sm:p-12 lg:grid-cols-2 ${
                i % 2 === 0 ? "bg-white" : "bg-ink-50/50"
              }`}
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${product.gradient} text-white`}
                >
                  <Icon name={product.icon} className="h-6 w-6" />
                </span>
                <h2 className="mt-5 font-display text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
                  {product.name}
                </h2>
                <p className="mt-2 text-base font-medium text-brand-600">
                  {product.tagline}
                </p>
                <p className="mt-4 text-base leading-relaxed text-ink-600">
                  {product.longDescription}
                </p>
                <ul className="mt-6 space-y-3">
                  {product.benefits.slice(0, 3).map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-500" />
                      <span className="text-sm text-ink-700">{b}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/products/${product.slug}`}
                  className="btn-primary mt-8"
                >
                  Explore {product.shortName}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <div className="rounded-2xl border border-ink-100 bg-white p-6 shadow-soft">
                  <div className="flex items-center justify-between border-b border-ink-100 pb-4">
                    <span className="text-sm font-semibold text-ink-900">
                      {product.heroMetric.label}
                    </span>
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${product.gradient} text-white`}
                    >
                      <Icon name={product.icon} className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-5 font-display text-4xl font-bold text-ink-900">
                    {product.heroMetric.value}
                  </p>
                  <p className="mt-1 text-sm text-ink-500">
                    {product.heroMetric.sub}
                  </p>
                  <div className="mt-6 grid grid-cols-3 gap-3 border-t border-ink-100 pt-5">
                    {product.stats.map((s) => (
                      <div key={s.label}>
                        <p className="font-display text-lg font-bold text-ink-900">
                          {s.value}
                        </p>
                        <p className="mt-0.5 text-[11px] leading-tight text-ink-500">
                          {s.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
