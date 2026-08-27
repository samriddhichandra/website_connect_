# Message Tweet Solutions

Message Tweet Solutions is a polished marketing website for a multi-channel growth platform. It presents the product, pricing, industry use cases, customer stories, articles, and contact flow in one responsive Next.js experience.

The interface is designed to feel clear and practical: light and dark themes, restrained motion, readable content, and a consistent brand mark across the navigation and footer.

## What is included

- Product pages for lead generation, SMS, WhatsApp, RCS, SEO, and social-media optimisation.
- Solutions, pricing, about, blog, contact, and custom 404 pages.
- Responsive desktop and mobile navigation, including an accessible menu and theme switcher.
- Reusable sections for calls to action, FAQs, product cards, and dashboards.
- Centralised site copy and data so common updates do not require hunting through page components.

## Built with

- [Next.js 14](https://nextjs.org/) and the App Router
- React 18 and TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React

## Run locally

You need Node.js 18.17+ and npm 9+.

```bash
npm install
npm run dev
```

Then visit [http://localhost:3000](http://localhost:3000).

If PowerShell blocks the npm script shim on Windows, run the `.cmd` form instead:

```powershell
npm.cmd install
npm.cmd run dev
```

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Starts the development server. |
| `npm run build` | Creates a production build and checks the application. |
| `npm run start` | Serves the production build. |
| `npm run lint` | Runs the project lint rules. |

## Where to make changes

```text
app/                    Routes, layouts, and global styles
  products/[slug]/       Product detail pages
  blog/[slug]/           Individual blog articles
components/             Shared UI and site sections
  BrandLogo.tsx          Reusable brand logo
lib/data.ts              Site copy, products, plans, FAQs, and articles
lib/types.ts             Shared content types
public/                 Static assets
```

For most copy changes, start with [lib/data.ts](./lib/data.ts). Shared visual tokens and dark-mode rules live in [app/globals.css](./app/globals.css), while [tailwind.config.ts](./tailwind.config.ts) contains the design-system configuration.

## Before deployment

Run a production check before publishing:

```bash
npm run lint
npm run build
```

The project can be deployed to any host that supports Next.js, including Vercel.
