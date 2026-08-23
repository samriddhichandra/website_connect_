"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { products, siteConfig } from "@/lib/data";
import { Icon } from "@/components/icon-map";
import ThemeToggle from "@/components/ThemeToggle";

const navLinks = [
  { label: "Solutions", href: "/solutions" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Resources", href: "/blog" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const openProducts = () => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    setProductsOpen(true);
  };

  const scheduleCloseProducts = () => {
    closeTimeout.current = setTimeout(() => setProductsOpen(false), 150);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/85 backdrop-blur-lg border-b border-ink-100 shadow-sm dark:bg-ink-950/85 dark:border-ink-800"
          : "bg-white/0 border-b border-transparent"
      }`}
    >
      <nav className="container-px mx-auto flex max-w-7xl items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-white font-display font-bold text-lg">
            G
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-ink-900">
            {siteConfig.name}
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          <div
            className="relative"
            onMouseEnter={openProducts}
            onMouseLeave={scheduleCloseProducts}
          >
            <button
              className="flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-ink-700 hover:text-ink-900 hover:bg-ink-50 transition-colors"
              onClick={() => setProductsOpen((v) => !v)}
              aria-expanded={productsOpen}
            >
              Products
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  productsOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <AnimatePresence>
              {productsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-1/2 top-full z-50 mt-2 w-[560px] -translate-x-1/2 rounded-2xl border border-ink-100 bg-white p-3 shadow-soft"
                >
                  <div className="grid grid-cols-2 gap-1">
                    {products.map((product) => (
                      <Link
                        key={product.slug}
                        href={`/products/${product.slug}`}
                        className="flex items-start gap-3 rounded-xl p-3 hover:bg-ink-50 transition-colors"
                        onClick={() => setProductsOpen(false)}
                      >
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${product.gradient} text-white`}
                        >
                          <Icon name={product.icon} className="h-5 w-5" />
                        </span>
                        <span>
                          <span className="block text-sm font-semibold text-ink-900">
                            {product.name}
                          </span>
                          <span className="block text-xs text-ink-500 mt-0.5 leading-snug">
                            {product.tagline}
                          </span>
                        </span>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-2 border-t border-ink-100 pt-2">
                    <Link
                      href="/products"
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-brand-600 hover:bg-brand-50 transition-colors"
                      onClick={() => setProductsOpen(false)}
                    >
                      View all products
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-ink-700 hover:text-ink-900 hover:bg-ink-50 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <ThemeToggle />
          <Link href="/contact" className="btn-ghost">
            Log in
          </Link>
          <Link href="/contact" className="btn-primary">
            Book a demo
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <button
            className="flex h-10 w-10 items-center justify-center rounded-lg text-ink-700 hover:bg-ink-50"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-ink-950/40 lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.25 }}
              className="absolute right-0 top-0 h-full w-[85%] max-w-sm overflow-y-auto bg-white p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <Link
                  href="/"
                  className="flex items-center gap-2"
                  onClick={() => setMobileOpen(false)}
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-white font-display font-bold text-lg">
                    G
                  </span>
                  <span className="font-display text-lg font-bold text-ink-900">
                    {siteConfig.name}
                  </span>
                </Link>
                <div className="flex items-center gap-1">
                  <ThemeToggle />
                  <button
                    className="flex h-10 w-10 items-center justify-center rounded-lg text-ink-700 hover:bg-ink-50"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-1">
                <button
                  className="flex items-center justify-between rounded-xl px-3 py-3 text-left text-base font-semibold text-ink-900 hover:bg-ink-50"
                  onClick={() => setMobileProductsOpen((v) => !v)}
                >
                  Products
                  <ChevronDown
                    className={`h-5 w-5 transition-transform ${
                      mobileProductsOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {mobileProductsOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden pl-2"
                    >
                      {products.map((product) => (
                        <Link
                          key={product.slug}
                          href={`/products/${product.slug}`}
                          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink-600 hover:bg-ink-50"
                          onClick={() => setMobileOpen(false)}
                        >
                          <Icon
                            name={product.icon}
                            className="h-4 w-4 text-brand-500"
                          />
                          {product.name}
                        </Link>
                      ))}
                      <Link
                        href="/products"
                        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-brand-600 hover:bg-ink-50"
                        onClick={() => setMobileOpen(false)}
                      >
                        View all products
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>

                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="rounded-xl px-3 py-3 text-base font-semibold text-ink-900 hover:bg-ink-50"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 border-t border-ink-100 pt-6">
                <Link
                  href="/contact"
                  className="btn-secondary w-full"
                  onClick={() => setMobileOpen(false)}
                >
                  Log in
                </Link>
                <Link
                  href="/contact"
                  className="btn-primary w-full"
                  onClick={() => setMobileOpen(false)}
                >
                  Book a demo
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
