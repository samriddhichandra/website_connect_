"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { products } from "@/lib/data";
import { Icon } from "@/components/icon-map";

export default function ProductsGrid() {
  return (
    <section className="section-y">
      <div className="container-px mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow mx-auto">Everything you need to grow</span>
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
            Six channels. One platform.
          </h2>
          <p className="mt-4 text-lg text-ink-600">
            Every tool your growth team needs, connected by shared data and
            unified reporting — no more stitching together point solutions.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, i) => (
            <motion.div
              key={product.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            >
              <Link
                href={`/products/${product.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white p-7 shadow-soft transition-all hover:-translate-y-1 hover:shadow-glow"
              >
                <div
                  className={`absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${product.gradient} opacity-10 blur-2xl transition-opacity group-hover:opacity-20`}
                />
                <span
                  className={`relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${product.gradient} text-white`}
                >
                  <Icon name={product.icon} className="h-6 w-6" />
                </span>
                <h3 className="relative mt-5 font-display text-lg font-bold text-ink-900">
                  {product.name}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-ink-600">
                  {product.description}
                </p>
                <span className="relative mt-6 inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
                  Learn more
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
