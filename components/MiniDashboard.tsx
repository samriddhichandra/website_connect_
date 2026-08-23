"use client";

import { motion } from "framer-motion";
import { Product } from "@/lib/types";
import { Icon } from "@/components/icon-map";
import { TrendingUp } from "lucide-react";

const bars = [30, 45, 38, 55, 48, 62, 70, 58, 78, 85, 76, 95];

export default function MiniDashboard({ product }: { product: Product }) {
  return (
    <div className="relative mx-auto w-full max-w-md rounded-2xl border border-ink-100 bg-white p-6 shadow-glow">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br ${product.gradient} text-white`}
          >
            <Icon name={product.icon} className="h-4 w-4" />
          </span>
          <span className="text-sm font-semibold text-ink-900">
            {product.name}
          </span>
        </div>
        <span className="flex items-center gap-1 rounded-full bg-accent-50 px-2.5 py-1 text-xs font-semibold text-accent-700">
          <TrendingUp className="h-3.5 w-3.5" />
          Live
        </span>
      </div>

      <div className="mt-6">
        <p className="text-xs font-medium uppercase tracking-wide text-ink-400">
          {product.heroMetric.label}
        </p>
        <p className="mt-1 font-display text-3xl font-bold text-ink-900">
          {product.heroMetric.value}
        </p>
        <p className="text-xs text-ink-500">{product.heroMetric.sub}</p>
      </div>

      <div className="mt-6 flex h-28 items-end gap-1.5">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            initial={{ height: 0 }}
            whileInView={{ height: `${h}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.03 }}
            className={`flex-1 rounded-t-sm bg-gradient-to-t ${product.gradient} opacity-80`}
          />
        ))}
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3 border-t border-ink-100 pt-5">
        {product.stats.map((s) => (
          <div key={s.label}>
            <p className="font-display text-base font-bold text-ink-900">
              {s.value}
            </p>
            <p className="mt-0.5 text-[10px] leading-tight text-ink-500">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
