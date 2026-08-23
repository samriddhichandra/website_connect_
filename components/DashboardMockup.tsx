"use client";

import { motion } from "framer-motion";
import { TrendingUp, MessageSquare, Target, Search } from "lucide-react";

const bars = [38, 52, 44, 68, 58, 74, 62, 88, 76, 94, 84, 100];

const channelRows = [
  { icon: Target, label: "Lead Generation", value: "4,218 leads", change: "+18.2%", color: "text-brand-600" },
  { icon: MessageSquare, label: "SMS Marketing", value: "98.1% open rate", change: "+4.6%", color: "text-accent-600" },
  { icon: Search, label: "Organic Search", value: "62,340 sessions", change: "+31.4%", color: "text-brand-600" },
];

export default function DashboardMockup() {
  return (
    <div className="relative rounded-2xl border border-ink-100 bg-white p-2 shadow-glow sm:p-3">
      <div className="rounded-xl border border-ink-100 bg-ink-50/60 p-4 sm:p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-red-400" />
            <span className="h-3 w-3 rounded-full bg-yellow-400" />
            <span className="h-3 w-3 rounded-full bg-green-400" />
          </div>
          <span className="hidden text-xs font-medium text-ink-400 sm:block">
            app.growthconnect.io/dashboard
          </span>
          <div className="h-6 w-6 rounded-full bg-gradient-to-br from-brand-500 to-accent-500" />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="rounded-xl border border-ink-100 bg-white p-5 shadow-soft lg:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-ink-400">
                  Total pipeline generated
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-ink-900">
                  $1,284,600
                </p>
              </div>
              <span className="flex items-center gap-1 rounded-full bg-accent-50 px-2.5 py-1 text-xs font-semibold text-accent-700">
                <TrendingUp className="h-3.5 w-3.5" />
                +26.8%
              </span>
            </div>
            <div className="mt-6 flex h-32 items-end gap-2">
              {bars.map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.04, ease: "easeOut" }}
                  className={`flex-1 rounded-t-md ${
                    i === bars.length - 1
                      ? "bg-gradient-to-t from-brand-600 to-accent-400"
                      : "bg-brand-100"
                  }`}
                />
              ))}
            </div>
            <div className="mt-2 flex justify-between text-[10px] font-medium text-ink-400">
              <span>Jan</span>
              <span>Mar</span>
              <span>May</span>
              <span>Jul</span>
              <span>Sep</span>
              <span>Nov</span>
            </div>
          </div>

          <div className="rounded-xl border border-ink-100 bg-white p-5 shadow-soft">
            <p className="text-xs font-medium uppercase tracking-wide text-ink-400">
              Conversion rate
            </p>
            <div className="mt-3 flex items-center justify-center">
              <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-[conic-gradient(theme(colors.brand.500)_0%_68%,theme(colors.ink.100)_68%_100%)]">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white">
                  <span className="font-display text-xl font-bold text-ink-900">
                    68%
                  </span>
                </div>
              </div>
            </div>
            <p className="mt-3 text-center text-xs text-ink-500">
              Visitor → qualified lead
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-ink-100 bg-white p-3 shadow-soft sm:p-5">
          <p className="mb-3 text-xs font-medium uppercase tracking-wide text-ink-400">
            Channel performance
          </p>
          <div className="divide-y divide-ink-100">
            {channelRows.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-3 py-3"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink-50">
                    <row.icon className="h-4 w-4 text-ink-600" />
                  </span>
                  <span className="text-sm font-medium text-ink-800">
                    {row.label}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="hidden text-sm text-ink-500 sm:block">
                    {row.value}
                  </span>
                  <span className={`text-sm font-semibold ${row.color}`}>
                    {row.change}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20, x: -10 }}
        whileInView={{ opacity: 1, y: 0, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="absolute -left-6 -bottom-6 hidden w-56 rounded-xl border border-ink-100 bg-white p-4 shadow-soft sm:block animate-float"
      >
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-50 text-accent-600">
            <MessageSquare className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-semibold text-ink-900">
              WhatsApp campaign sent
            </p>
            <p className="text-[11px] text-ink-500">12,480 delivered · 2m ago</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -20, x: 10 }}
        whileInView={{ opacity: 1, y: 0, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.65 }}
        className="absolute -right-4 -top-6 hidden w-52 rounded-xl border border-ink-100 bg-white p-4 shadow-soft sm:block animate-float-delayed"
      >
        <p className="text-xs font-semibold text-ink-900">New lead scored</p>
        <div className="mt-2 flex items-center gap-2">
          <div className="h-1.5 flex-1 rounded-full bg-ink-100">
            <div className="h-1.5 w-[92%] rounded-full bg-gradient-to-r from-brand-500 to-accent-400" />
          </div>
          <span className="text-xs font-bold text-brand-600">92</span>
        </div>
        <p className="mt-1 text-[11px] text-ink-500">Hot lead · Enterprise fit</p>
      </motion.div>
    </div>
  );
}
