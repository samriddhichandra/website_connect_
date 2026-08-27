"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, PlayCircle, Sparkles } from "lucide-react";
import DashboardMockup from "@/components/DashboardMockup";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-brand-50/40 to-white dark:from-ink-950 dark:via-brand-950/35 dark:to-ink-950">
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)] opacity-40" />
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-brand-300/30 blur-3xl animate-blob" />
      <div className="pointer-events-none absolute top-10 -left-24 h-72 w-72 rounded-full bg-accent-300/30 blur-3xl animate-blob" />

      <div className="container-px relative mx-auto max-w-7xl pt-16 pb-8 sm:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow mx-auto"
          >
            <Sparkles className="h-3.5 w-3.5 text-brand-500" />
            One platform for every growth channel
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-6 font-display text-4xl font-bold leading-[1.1] tracking-tight text-ink-900 sm:text-5xl lg:text-6xl"
          >
            Find, message, and convert{" "}
            customers with{" "}
            <br className="hidden sm:block" />
            <span className="gradient-text">one connected platform</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-600"
          >
            Message Tweet Solutions unifies lead generation, SMS, WhatsApp, RCS, SEO,
            and social optimization — so your team can run every growth
            channel from a single dashboard instead of five disconnected
            tools.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link href="/contact" className="btn-primary px-7 py-3.5 text-base">
              Contact us
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/products"
              className="btn-secondary px-7 py-3.5 text-base"
            >
              <PlayCircle className="h-4 w-4" />
              Explore products
            </Link>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-6 text-sm text-ink-500"
          >
            No credit card required · 14-day free trial · Cancel anytime
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mx-auto mt-16 max-w-5xl"
        >
          <DashboardMockup />
        </motion.div>
      </div>
    </section>
  );
}
