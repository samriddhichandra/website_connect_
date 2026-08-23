"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { pricingPlans } from "@/lib/data";

export default function PricingSection() {
  const [yearly, setYearly] = useState(true);

  return (
    <section className="section-y pt-0">
      <div className="container-px mx-auto max-w-7xl">
        <div className="flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-1 rounded-full border border-ink-200 bg-white p-1 shadow-soft">
            <button
              onClick={() => setYearly(false)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                !yearly ? "bg-ink-900 text-white" : "text-ink-600"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                yearly ? "bg-ink-900 text-white" : "text-ink-600"
              }`}
            >
              Yearly
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  yearly
                    ? "bg-accent-400 text-ink-950"
                    : "bg-accent-100 text-accent-700"
                }`}
              >
                Save 20%
              </span>
            </button>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan, i) => {
            const price = yearly ? plan.yearlyPrice : plan.monthlyPrice;
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className={`relative flex flex-col rounded-3xl border p-8 ${
                  plan.featured
                    ? "border-brand-500 bg-ink-950 text-white shadow-glow lg:-translate-y-3"
                    : "border-ink-100 bg-white"
                }`}
              >
                {plan.featured && (
                  <span className="absolute -top-3.5 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-gradient-to-r from-brand-500 to-accent-500 px-4 py-1.5 text-xs font-bold text-white">
                    <Sparkles className="h-3.5 w-3.5" />
                    Most popular
                  </span>
                )}

                <h3
                  className={`font-display text-xl font-bold ${
                    plan.featured ? "text-white" : "text-ink-900"
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`mt-2 text-sm ${
                    plan.featured ? "text-ink-300" : "text-ink-600"
                  }`}
                >
                  {plan.description}
                </p>

                <div className="mt-6 flex items-end gap-1">
                  {price !== null ? (
                    <>
                      <span
                        className={`font-display text-4xl font-bold ${
                          plan.featured ? "text-white" : "text-ink-900"
                        }`}
                      >
                        ${price}
                      </span>
                      <span
                        className={`mb-1 text-sm ${
                          plan.featured ? "text-ink-400" : "text-ink-500"
                        }`}
                      >
                        {plan.priceSuffix}
                      </span>
                    </>
                  ) : (
                    <span
                      className={`font-display text-4xl font-bold ${
                        plan.featured ? "text-white" : "text-ink-900"
                      }`}
                    >
                      Custom
                    </span>
                  )}
                </div>

                <Link
                  href="/contact"
                  className={`mt-7 w-full rounded-full px-6 py-3 text-center text-sm font-semibold transition-all active:scale-[0.98] ${
                    plan.featured
                      ? "bg-white text-ink-900 hover:bg-brand-50"
                      : "bg-ink-900 text-white hover:bg-brand-600"
                  }`}
                >
                  {plan.cta}
                </Link>

                <ul className="mt-8 space-y-3.5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          plan.featured ? "text-accent-400" : "text-brand-500"
                        }`}
                      />
                      <span
                        className={`text-sm ${
                          plan.featured ? "text-ink-200" : "text-ink-700"
                        }`}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
