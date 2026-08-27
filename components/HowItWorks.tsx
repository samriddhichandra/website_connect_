"use client";

import { motion } from "framer-motion";
import { howItWorksSteps } from "@/lib/data";

export default function HowItWorks() {
  return (
    <section className="section-y bg-ink-50/60">
      <div className="container-px mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow mx-auto">How it works</span>
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
            Up and running in days, not months
          </h2>
          <p className="mt-4 text-lg text-ink-600">
            Message Tweeet Solutions is built to get your team live fast — no lengthy
            implementation cycles required.
          </p>
        </div>

        <div className="relative mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-ink-200 to-transparent lg:block" />
          {howItWorksSteps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative"
            >
              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-ink-200 bg-white font-display text-sm font-bold text-brand-600 shadow-soft">
                {step.step}
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-ink-900">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
