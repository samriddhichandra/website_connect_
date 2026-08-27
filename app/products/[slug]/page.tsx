import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { products } from "@/lib/data";
import { Icon } from "@/components/icon-map";
import PhoneMockup from "@/components/PhoneMockup";
import MiniDashboard from "@/components/MiniDashboard";
import FAQ from "@/components/FAQ";
import CTASection from "@/components/CTASection";
import ProductPageMotion from "@/components/ProductPageMotion";

interface ProductPageProps {
  params: { slug: string };
}

const messagingSlugs = ["sms-marketing", "whatsapp-marketing", "rcs-messaging"];

const phoneBubbles: Record<string, { from: "brand" | "them"; text: string; time: string; read?: boolean }[]> = {
  "sms-marketing": [
    { from: "brand", text: "Hi Jordan! Your cart is waiting — here's 15% off to complete your order 👉 gc.link/cart", time: "9:41 AM", read: true },
    { from: "them", text: "Oh nice, is this still valid today?", time: "9:44 AM" },
    { from: "brand", text: "Yes! Valid until midnight tonight. Want me to send the checkout link again?", time: "9:44 AM", read: true },
    { from: "them", text: "Yes please 🙌", time: "9:45 AM" },
  ],
  "whatsapp-marketing": [
    { from: "brand", text: "Hi Amara! Your order #4821 has shipped and will arrive Thursday 📦", time: "10:02 AM", read: true },
    { from: "them", text: "Great, thank you! Can I change the delivery address?", time: "10:05 AM" },
    { from: "brand", text: "Of course — reply with the new address and we'll update it right away.", time: "10:05 AM", read: true },
    { from: "them", text: "Perfect, sending it now.", time: "10:06 AM" },
  ],
  "rcs-messaging": [
    { from: "brand", text: "New Fall Collection just dropped 🍂 Swipe to explore the full lineup →", time: "8:15 PM", read: true },
    { from: "them", text: "This looks great, is the jacket in stock?", time: "8:20 PM" },
    { from: "brand", text: "Yes, sizes S–XL available. Tap below to reserve yours.", time: "8:20 PM", read: true },
    { from: "them", text: "Reserving the M now, thanks!", time: "8:22 PM" },
  ],
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }: ProductPageProps): Metadata {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) notFound();

  const otherProducts = products.filter((p) => p.slug !== product.slug).slice(0, 3);
  const isMessaging = messagingSlugs.includes(product.slug);

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50/60 via-white to-white">
        <div className="pointer-events-none absolute inset-0 bg-grid-pattern bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)] opacity-40" />
        <div className="container-px relative mx-auto max-w-7xl pb-16 pt-20 sm:pt-24">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
            <ProductPageMotion>
              <span className="eyebrow">
                <Icon name={product.icon} className="h-3.5 w-3.5 text-brand-500" />
                {product.name}
              </span>
              <h1 className="mt-6 font-display text-4xl font-bold leading-tight tracking-tight text-ink-900 sm:text-5xl">
                {product.tagline}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-600">
                {product.longDescription}
              </p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Link href="/contact" className="btn-primary px-7 py-3.5 text-base">
                  Contact us
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/pricing" className="btn-secondary px-7 py-3.5 text-base">
                  See pricing
                </Link>
              </div>
              <div className="mt-10 flex items-center gap-8 border-t border-ink-100 pt-8">
                <div>
                  <p className="font-display text-3xl font-bold text-ink-900">
                    {product.heroMetric.value}
                  </p>
                  <p className="mt-1 text-sm text-ink-500">
                    {product.heroMetric.label}
                  </p>
                </div>
                <div className="h-10 w-px bg-ink-100" />
                <div>
                  <p className="font-display text-3xl font-bold text-ink-900">
                    {product.stats[0].value}
                  </p>
                  <p className="mt-1 text-sm text-ink-500">
                    {product.stats[0].label}
                  </p>
                </div>
              </div>
            </ProductPageMotion>

            <ProductPageMotion delay={0.2}>
              {isMessaging ? (
                <PhoneMockup
                  gradient={product.gradient}
                  brandLabel={product.name}
                  bubbles={phoneBubbles[product.slug]}
                />
              ) : (
                <MiniDashboard product={product} />
              )}
            </ProductPageMotion>
          </div>
        </div>
      </section>

      <section className="section-y pt-0">
        <div className="container-px mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow mx-auto">Features</span>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
              Everything you need, built in
            </h2>
            <p className="mt-4 text-lg text-ink-600">
              No add-ons, no hidden modules — {product.shortName} ships with
              every feature your team needs from day one.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {product.features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-ink-100 bg-white p-6 shadow-soft"
              >
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${product.gradient} text-white`}
                >
                  <Icon name={feature.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-ink-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-ink-50/60">
        <div className="container-px mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="eyebrow">Benefits</span>
              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
                Why teams choose {product.shortName}
              </h2>
              <ul className="mt-8 space-y-4">
                {product.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-500" />
                    <span className="text-base text-ink-700">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {product.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-ink-100 bg-white p-6 shadow-soft"
                >
                  <p className="font-display text-3xl font-bold text-ink-900">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm text-ink-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-px mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow mx-auto">Use cases</span>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
              Built for how you actually work
            </h2>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {product.useCases.map((useCase, i) => (
              <div
                key={useCase.title}
                className="rounded-2xl border border-ink-100 bg-white p-6"
              >
                <span className="font-display text-sm font-bold text-brand-500">
                  0{i + 1}
                </span>
                <h3 className="mt-3 font-display text-base font-bold text-ink-900">
                  {useCase.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">
                  {useCase.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQ
        items={product.faqs}
        title={`${product.shortName} questions, answered`}
      />

      <section className="pb-4">
        <div className="container-px mx-auto max-w-7xl">
          <div className="border-t border-ink-100 pt-14">
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink-900">
              Explore other products
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {otherProducts.map((p) => (
                <Link
                  key={p.slug}
                  href={`/products/${p.slug}`}
                  className="group rounded-2xl border border-ink-100 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-soft"
                >
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${p.gradient} text-white`}
                  >
                    <Icon name={p.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold text-ink-900">
                    {p.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-ink-600">{p.tagline}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title={`Ready to launch ${product.shortName}?`}
        subtitle="Talk to our team and see how Message Tweeet Solutions fits into your existing stack."
      />
    </>
  );
}
