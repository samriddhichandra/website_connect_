import type { Metadata } from "next";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import FAQ from "@/components/FAQ";
import { siteConfig, faqs } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the GrowthConnect team to book a demo, ask a question, or talk about your growth marketing goals.",
};

const contactMethods = [
  {
    icon: Mail,
    label: "Email us",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: Phone,
    label: "Call us",
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`,
  },
  {
    icon: MapPin,
    label: "Visit us",
    value: siteConfig.address,
    href: "#",
  },
  {
    icon: MessageCircle,
    label: "Live chat",
    value: "Available weekdays, 9am–6pm PT",
    href: "#",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let's talk about your growth goals"
        subtitle="Book a personalized demo or send us a message — our team typically responds within one business day."
      />

      <section className="section-y pt-0">
        <div className="container-px mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
            <div className="lg:col-span-3 rounded-3xl border border-ink-100 bg-white p-8 shadow-soft sm:p-10">
              <h2 className="font-display text-xl font-bold text-ink-900">
                Send us a message
              </h2>
              <p className="mt-1.5 text-sm text-ink-600">
                Fill out the form and our team will get back to you shortly.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>

            <div className="lg:col-span-2 space-y-4">
              {contactMethods.map((method) => (
                <div
                  key={method.label}
                  className="flex items-start gap-4 rounded-2xl border border-ink-100 bg-ink-50/50 p-6"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-white">
                    <method.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink-900">
                      {method.label}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-600">
                      {method.value}
                    </p>
                  </div>
                </div>
              ))}

              <div className="rounded-2xl border border-ink-100 bg-gradient-to-br from-ink-950 to-brand-950 p-6 text-white">
                <p className="font-display text-base font-bold">
                  Prefer a live walkthrough?
                </p>
                <p className="mt-2 text-sm text-ink-300">
                  Book a 30-minute demo with our team and see GrowthConnect
                  configured for your use case.
                </p>
                <a
                  href="mailto:hello@growthconnect.io?subject=Demo%20request"
                  className="mt-5 inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink-900 transition-colors hover:bg-brand-50"
                >
                  Book a demo
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FAQ items={faqs} title="Common questions" compact={false} />
    </>
  );
}
