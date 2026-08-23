"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { FAQItem } from "@/lib/types";

interface FAQProps {
  items: FAQItem[];
  title?: string;
  subtitle?: string;
  compact?: boolean;
}

export default function FAQ({ items, title, subtitle, compact }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className={compact ? "" : "section-y"}>
      <div className="container-px mx-auto max-w-3xl">
        {title && (
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow mx-auto">FAQ</span>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-4 text-lg text-ink-600">{subtitle}</p>
            )}
          </div>
        )}

        <div className={`${title ? "mt-12" : ""} space-y-3`}>
          {items.map((item, i) => {
            const open = openIndex === i;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-2xl border border-ink-100 bg-white"
              >
                <button
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  onClick={() => toggle(i)}
                  aria-expanded={open}
                >
                  <span className="text-sm font-semibold text-ink-900 sm:text-base">
                    {item.question}
                  </span>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink-50 text-ink-600 transition-transform duration-200 ${
                      open ? "rotate-45" : ""
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm leading-relaxed text-ink-600">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
