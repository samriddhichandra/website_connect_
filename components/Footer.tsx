import Link from "next/link";
import { Twitter, Linkedin, Instagram, Youtube, Mail } from "lucide-react";
import { products, siteConfig } from "@/lib/data";

const footerNav = {
  Products: products.map((p) => ({ label: p.name, href: `/products/${p.slug}` })),
  Company: [
    { label: "About us", href: "/about" },
    { label: "Solutions", href: "/solutions" },
    { label: "Pricing", href: "/pricing" },
    { label: "Resources", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  Resources: [
    { label: "Blog", href: "/blog" },
    { label: "Case studies", href: "/blog" },
    { label: "Help center", href: "/contact" },
    { label: "API docs", href: "/contact" },
  ],
  Legal: [
    { label: "Privacy policy", href: "/contact" },
    { label: "Terms of service", href: "/contact" },
    { label: "Cookie policy", href: "/contact" },
    { label: "Security", href: "/contact" },
  ],
};

const socials = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="border-t border-ink-100 bg-ink-950 text-ink-300">
      <div className="container-px mx-auto max-w-7xl py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-6">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-white font-display font-bold text-lg">
                M
              </span>
              <span className="font-display text-lg font-bold text-white">
                {siteConfig.name}
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-400">
              {siteConfig.description}
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-800 text-ink-400 transition-colors hover:border-brand-500 hover:text-white"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerNav).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-white">{title}</h4>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-ink-800 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink-500">
            © {new Date().getFullYear()} {siteConfig.name}, Inc. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-3 text-xs text-ink-500">
            <a
              href={siteConfig.url}
              className="hover:text-white transition-colors"
            >
              messagetweet.com
            </a>
            <Mail className="h-3.5 w-3.5" />
            <a
              href={`mailto:${siteConfig.email}`}
              className="hover:text-white transition-colors"
            >
              {siteConfig.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
