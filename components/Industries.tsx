"use client";

import { motion } from "framer-motion";
import { industries } from "@/lib/data";
import { Icon } from "@/components/icon-map";

export default function Industries() {
  return (
    <section className="section-y">
      <div className="container-px mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow mx-auto">Built for every industry</span>
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
            Purpose-built for how your industry sells
          </h2>
          <p className="mt-4 text-lg text-ink-600">
            From e-commerce to healthcare, Message Tweeet Solutions adapts to the
            channels and compliance needs your industry demands.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, i) => (
            <motion.div
              key={industry.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
              className="flex items-start gap-4 rounded-2xl border border-ink-100 bg-white p-6 transition-colors hover:border-brand-200 hover:bg-brand-50/30"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink-50 text-brand-600">
                <Icon name={industry.icon} className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-base font-bold text-ink-900">
                  {industry.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-600">
                  {industry.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
