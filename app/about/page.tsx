import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Stats from "@/components/Stats";
import CTASection from "@/components/CTASection";
import { Heart, Rocket, Users2, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Message Tweeet Solutions' mission is to give every growth team the tools to reach customers on any channel from one connected platform.",
};

const values = [
  {
    icon: Rocket,
    title: "Move with urgency",
    description:
      "We ship fast and iterate in public — our roadmap is shaped directly by customer feedback.",
  },
  {
    icon: Heart,
    title: "Customer obsessed",
    description:
      "Every feature starts with a real problem a customer brought to us, not a guess at what might be useful.",
  },
  {
    icon: Users2,
    title: "Radically transparent",
    description:
      "From pricing to product roadmap, we default to sharing openly with our customers and each other.",
  },
  {
    icon: ShieldCheck,
    title: "Earn trust daily",
    description:
      "We handle customer data and messaging responsibly — compliance isn't an afterthought, it's core to the product.",
  },
];

const timeline = [
  {
    year: "2019",
    title: "Message Tweeet Solutions founded",
    description:
      "Started as a simple SMS tool for a handful of e-commerce brands in Gurugram.",
  },
  {
    year: "2021",
    title: "WhatsApp & lead generation launch",
    description:
      "Expanded into conversational commerce and pipeline tooling as customers asked for more channels.",
  },
  {
    year: "2023",
    title: "SEO & social optimization added",
    description:
      "Rounded out the platform to cover organic growth alongside paid and owned messaging channels.",
  },
  {
    year: "2025",
    title: "RCS messaging & global expansion",
    description:
      "Launched RCS support and expanded to serve customers across 48 countries.",
  },
];

const team = [
  { name: "Elena Marsh", role: "Co-founder & CEO", initials: "EM" },
  { name: "Rahul Bhatt", role: "Co-founder & CTO", initials: "RB" },
  { name: "Naomi Chen", role: "VP of Product", initials: "NC" },
  { name: "Owen Fairweather", role: "VP of Engineering", initials: "OF" },
  { name: "Aiko Tanaka", role: "Head of Customer Success", initials: "AT" },
  { name: "Diego Salazar", role: "Head of Marketing", initials: "DS" },
  { name: "Grace Adeyemi", role: "Head of Sales", initials: "GA" },
  { name: "Felix Novak", role: "Head of Design", initials: "FN" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Message Tweeet Solutions"
        title="We believe growth shouldn't require a dozen disconnected tools"
        subtitle="Message Tweeet Solutions was built by a small team of marketers and engineers tired of stitching together five different platforms just to run a single campaign."
      />

      <section className="section-y pt-0">
        <div className="container-px mx-auto max-w-4xl">
          <div className="rounded-3xl border border-ink-100 bg-ink-50/50 p-8 sm:p-12">
            <h2 className="font-display text-2xl font-bold text-ink-900">
              Our mission
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-600">
              Give every growth team — no matter their size — the ability to
              find, message, and convert customers on any channel from a
              single connected platform. We believe great marketing shouldn&apos;t
              require a dozen logins, duplicate contact lists, or disconnected
              reporting.
            </p>
          </div>
        </div>
      </section>

      <section className="section-y bg-ink-50/60 pt-0">
        <div className="container-px mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow mx-auto">Our values</span>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
              What drives how we build
            </h2>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border border-ink-100 bg-white p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-white">
                  <value.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-ink-900">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Stats />

      <section className="section-y">
        <div className="container-px mx-auto max-w-4xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow mx-auto">Our story</span>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
              From one channel to a full platform
            </h2>
          </div>
          <div className="mt-14 space-y-10 border-l border-ink-100 pl-8">
            {timeline.map((item) => (
              <div key={item.year} className="relative">
                <span className="absolute -left-[2.55rem] flex h-6 w-6 items-center justify-center rounded-full bg-brand-500 text-[10px] font-bold text-white ring-4 ring-white">
                  •
                </span>
                <p className="text-sm font-semibold text-brand-600">
                  {item.year}
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-ink-900">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-ink-50/60">
        <div className="container-px mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow mx-auto">Leadership</span>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
              Meet the team
            </h2>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {team.map((member) => (
              <div key={member.name} className="text-center">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-accent-500 text-lg font-bold text-white">
                  {member.initials}
                </span>
                <p className="mt-3 text-sm font-semibold text-ink-900">
                  {member.name}
                </p>
                <p className="text-xs text-ink-500">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Want to join the team?"
        subtitle="We're always looking for curious, customer-obsessed people to help shape the future of Message Tweeet Solutions."
        primaryLabel="View open roles"
        primaryHref="/contact"
        secondaryLabel="Contact us"
        secondaryHref="/contact"
      />
    </>
  );
}
