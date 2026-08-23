import { trustLogos } from "@/lib/data";

export default function TrustLogos() {
  const doubled = [...trustLogos, ...trustLogos];

  return (
    <section className="border-y border-ink-100 bg-ink-50/50 py-10">
      <div className="container-px mx-auto max-w-7xl">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-ink-400">
          Trusted by growth teams at 12,000+ companies
        </p>
      </div>
      <div className="relative mt-6 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-50/50 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-50/50 to-transparent" />
        <div className="flex w-max animate-marquee gap-16">
          {doubled.map((logo, i) => (
            <span
              key={`${logo}-${i}`}
              className="flex items-center whitespace-nowrap text-xl font-display font-bold tracking-tight text-ink-300"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
