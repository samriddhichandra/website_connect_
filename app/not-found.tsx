import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-accent-500 text-white">
        <Compass className="h-7 w-7" />
      </span>
      <p className="mt-6 font-display text-6xl font-bold text-ink-900">404</p>
      <h1 className="mt-3 font-display text-2xl font-bold text-ink-900">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-3 max-w-md text-base text-ink-600">
        The page you&apos;re looking for may have been moved or doesn&apos;t exist.
        Let&apos;s get you back on track.
      </p>
      <Link href="/" className="btn-primary mt-8">
        Back to homepage
        <ArrowRight className="h-4 w-4" />
      </Link>
    </section>
  );
}
