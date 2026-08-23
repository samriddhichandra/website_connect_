"use client";

import { motion } from "framer-motion";
import { stats } from "@/lib/data";
import { Icon } from "@/components/icon-map";

export default function Stats() {
  return (
    <section className="section-y bg-ink-950">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="text-center"
            >
              <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/5 text-accent-400">
                <Icon name={stat.icon} className="h-5 w-5" />
              </div>
              <p className="font-display text-3xl font-bold text-white sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-ink-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
