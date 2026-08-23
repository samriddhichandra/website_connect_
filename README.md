# GrowthConnect

GrowthConnect is a responsive marketing website for a digital-marketing platform. It presents a connected product suite for capturing demand, engaging customers, and improving organic visibility.

The site is built with Next.js, TypeScript, Tailwind CSS, Framer Motion, and Lucide icons.

## Product suite

- **Lead Generation**: capture, qualify, score, and route inbound demand.
- **SMS Marketing**: send compliant campaigns, automations, and two-way messages.
- **WhatsApp Marketing**: create rich, conversational customer journeys.
- **RCS Messaging**: deliver branded, interactive mobile experiences.
- **SEO**: plan, optimize, and measure organic growth.
- **Social Media Optimization**: organize content and strengthen social reach.

## Features

- Responsive pages for products, solutions, pricing, company information, resources, and contact.
- Dynamic product and blog routes.
- Light and dark themes with a saved visitor preference.
- Motion-driven interface details with accessible navigation and mobile menu.
- Reusable components and centralized, editable site content.

## Tech stack

- [Next.js 14](https://nextjs.org/) with the App Router
- React 18 and TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React icons

## Getting started

### Prerequisites

- Node.js 18.17 or later
- npm 9 or later

### Install and run

```bash
npm install
npm run dev
```

On Windows systems where PowerShell blocks the `npm` script shim, use:

```powershell
npm.cmd install
npm.cmd run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the local development server. |
| `npm run build` | Creates an optimized production build. |
| `npm run start` | Runs the production build locally. |
| `npm run lint` | Runs the configured lint checks. |

## Project structure

```text
app/                    Routes, layouts, and global styles
  products/[slug]/       Product detail pages
  blog/[slug]/           Blog article pages
components/             Reusable sections and interface components
lib/                    Types and site/product content
public/                 Static files
```

## Content and theming

- Edit [lib/data.ts](./lib/data.ts) to update product copy, pricing, FAQs, testimonials, and blog content.
- Update brand colours and design tokens in [tailwind.config.ts](./tailwind.config.ts).
- Global styling and dark-mode surface rules live in [app/globals.css](./app/globals.css).
- The theme toggle is in [components/ThemeToggle.tsx](./components/ThemeToggle.tsx).

## Deployment

Create a production build before deploying:

```bash
npm run build
npm run start
```

The project can be deployed to any hosting provider that supports Next.js, including Vercel.
