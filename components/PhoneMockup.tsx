"use client";

import { motion } from "framer-motion";
import { Signal, Wifi, BatteryFull, Check, CheckCheck } from "lucide-react";

interface Bubble {
  from: "brand" | "them";
  text: string;
  time: string;
  read?: boolean;
}

interface PhoneMockupProps {
  gradient: string;
  brandLabel: string;
  bubbles: Bubble[];
}

export default function PhoneMockup({
  gradient,
  brandLabel,
  bubbles,
}: PhoneMockupProps) {
  return (
    <div className="relative mx-auto w-full max-w-[300px]">
      <div className="relative rounded-[2.5rem] border-[8px] border-ink-950 bg-ink-950 shadow-2xl">
        <div className="absolute left-1/2 top-0 z-20 h-5 w-28 -translate-x-1/2 rounded-b-2xl bg-ink-950" />
        <div className="overflow-hidden rounded-[2rem] bg-ink-50">
          <div className="flex items-center justify-between px-5 pb-1 pt-3 text-[10px] font-semibold text-ink-900">
            <span>9:41</span>
            <div className="flex items-center gap-1">
              <Signal className="h-3 w-3" />
              <Wifi className="h-3 w-3" />
              <BatteryFull className="h-3.5 w-3.5" />
            </div>
          </div>

          <div
            className={`flex items-center gap-2 bg-gradient-to-r ${gradient} px-4 py-3 text-white`}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-xs font-bold">
              GC
            </span>
            <div>
              <p className="text-xs font-semibold">{brandLabel}</p>
              <p className="text-[10px] text-white/80">Active now</p>
            </div>
          </div>

          <div className="flex min-h-[360px] flex-col gap-3 px-4 py-4">
            {bubbles.map((b, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.15 }}
                className={`flex flex-col ${
                  b.from === "brand" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    b.from === "brand"
                      ? `bg-gradient-to-br ${gradient} text-white rounded-br-sm`
                      : "bg-white text-ink-800 rounded-bl-sm shadow-soft"
                  }`}
                >
                  {b.text}
                </div>
                <span className="mt-1 flex items-center gap-1 text-[9px] text-ink-400">
                  {b.time}
                  {b.from === "brand" &&
                    (b.read ? (
                      <CheckCheck className="h-3 w-3 text-brand-500" />
                    ) : (
                      <Check className="h-3 w-3" />
                    ))}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
