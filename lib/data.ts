import {
  Product,
  Testimonial,
  PricingPlan,
  FAQItem,
  Industry,
  BlogPost,
  Stat,
} from "./types";

export const siteConfig = {
  name: "Message Tweeet Solutions",
  url: "https://messagetweet.com",
  tagline: "The growth marketing platform for ambitious teams",
  description:
    "Message Tweeet Solutions unifies lead generation, SMS, WhatsApp, RCS, SEO, and social optimization into one connected platform — so your team can find, message, and convert customers without switching tools.",
  email: "hello@messagetweet.com",
  phone: "+91 124 456 7890",
  address: "Sector 44, Gurugram, Haryana 122003, India",
};

export const products: Product[] = [
  {
    slug: "lead-generation",
    name: "Lead Generation",
    shortName: "Lead Gen",
    tagline: "Fill your pipeline on autopilot",
    description:
      "Capture, score, and route high-intent leads from every channel into one unified pipeline.",
    longDescription:
      "Message Tweeet Solutions Lead Generation combines intelligent forms, on-site intent tracking, and enrichment to turn anonymous visitors into sales-ready leads. Automatically score and route every lead to the right rep the moment they show buying intent, so your team spends time closing instead of searching.",
    icon: "Target",
    gradient: "from-brand-500 to-accent-500",
    accentColor: "brand",
    heroMetric: { label: "Avg. increase in qualified leads", value: "3.4x", sub: "within 90 days" },
    features: [
      {
        icon: "MousePointerClick",
        title: "Smart capture forms",
        description:
          "No-code, high-converting forms and pop-ups that adapt based on visitor behavior and traffic source.",
      },
      {
        icon: "Filter",
        title: "AI lead scoring",
        description:
          "Automatically rank leads by intent and fit so your reps always work the hottest opportunities first.",
      },
      {
        icon: "Workflow",
        title: "Dynamic routing",
        description:
          "Send leads to the right owner, team, or automation in real time based on custom rules.",
      },
      {
        icon: "Layers",
        title: "Enrichment built-in",
        description:
          "Append firmographic and contact data automatically — no third-party enrichment tool required.",
      },
      {
        icon: "LineChart",
        title: "Attribution reporting",
        description:
          "See exactly which campaigns, pages, and channels are driving pipeline and revenue.",
      },
      {
        icon: "Zap",
        title: "Native integrations",
        description:
          "Sync leads instantly to your CRM, ad platforms, and outbound tools with zero manual work.",
      },
    ],
    benefits: [
      "Cut cost-per-lead by consolidating capture, scoring, and routing in one system",
      "Reduce lead response time from hours to seconds with instant routing",
      "Give sales a single, prioritized queue instead of five disconnected tools",
      "Prove marketing ROI with attribution tied directly to pipeline and revenue",
    ],
    useCases: [
      {
        title: "B2B sales inquiries",
        description:
          "Qualify and route sales inquiries to the right AE instantly based on company size and territory.",
      },
      {
        title: "E-commerce waitlists",
        description:
          "Capture high-intent shoppers with exit-intent offers and follow up automatically.",
      },
      {
        title: "Event and webinar signups",
        description:
          "Turn registrants into a nurture sequence and flag the ones ready for a sales conversation.",
      },
    ],
    stats: [
      { label: "Qualified lead lift", value: "+340%" },
      { label: "Avg. lead response time", value: "<60s" },
      { label: "Forms deployed", value: "120K+" },
    ],
    faqs: [
      {
        question: "Can I use my existing forms and landing pages?",
        answer:
          "Yes. Drop in our lightweight capture script alongside your existing forms, or build new ones with our no-code editor in minutes.",
      },
      {
        question: "How does lead scoring work?",
        answer:
          "Our model factors in firmographic fit, on-site behavior, and engagement history to generate a 0-100 score you can fully customize.",
      },
      {
        question: "Which CRMs are supported?",
        answer:
          "Message Tweeet Solutions natively syncs with all major CRMs and offers an open API and webhooks for anything custom.",
      },
    ],
  },
  {
    slug: "sms-marketing",
    name: "SMS Marketing",
    shortName: "SMS",
    tagline: "Text messages that actually get opened",
    description:
      "Send personalized, compliant SMS campaigns and automations with open rates that email can't touch.",
    longDescription:
      "Reach customers where they already are. Message Tweeet Solutions SMS Marketing gives you drag-and-drop campaign building, two-way conversations, and lifecycle automations — all with built-in compliance for TCPA, GDPR, and carrier requirements so you can scale without risk.",
    icon: "MessageSquare",
    gradient: "from-accent-500 to-brand-600",
    accentColor: "accent",
    heroMetric: { label: "Average open rate", value: "98%", sub: "vs. 20% for email" },
    features: [
      {
        icon: "Inbox",
        title: "Two-way conversations",
        description:
          "Run real conversations at scale with a shared inbox your whole team can manage together.",
      },
      {
        icon: "Workflow",
        title: "Lifecycle automations",
        description:
          "Trigger texts based on purchases, cart abandonment, appointments, or any custom event.",
      },
      {
        icon: "Users",
        title: "Smart segmentation",
        description:
          "Target campaigns by behavior, purchase history, location, or custom attributes.",
      },
      {
        icon: "ShieldCheck",
        title: "Built-in compliance",
        description:
          "Automatic opt-in/opt-out handling, quiet hours, and carrier registration keep you compliant.",
      },
      {
        icon: "BarChart3",
        title: "Real-time analytics",
        description:
          "Track deliverability, click-through, and revenue attribution for every campaign.",
      },
      {
        icon: "Zap",
        title: "A/B testing",
        description:
          "Test send times, copy, and offers automatically to keep improving performance.",
      },
    ],
    benefits: [
      "Reach customers with a 98% average open rate within 3 minutes of sending",
      "Recover abandoned carts and missed appointments automatically",
      "Stay fully compliant with built-in opt-in management and quiet hours",
      "Turn one-time buyers into repeat customers with lifecycle journeys",
    ],
    useCases: [
      {
        title: "Cart abandonment recovery",
        description:
          "Automatically text shoppers who leave items behind with a personalized nudge and offer.",
      },
      {
        title: "Appointment reminders",
        description:
          "Cut no-shows with automated reminders and one-tap confirm/reschedule links.",
      },
      {
        title: "Flash sales & drops",
        description:
          "Notify your most engaged segment instantly when a new product or deal goes live.",
      },
    ],
    stats: [
      { label: "Average open rate", value: "98%" },
      { label: "Average CTR", value: "29%" },
      { label: "Messages sent monthly", value: "80M+" },
    ],
    faqs: [
      {
        question: "Do I need my own phone number?",
        answer:
          "We provision a dedicated 10DLC or toll-free number for you and handle carrier registration automatically.",
      },
      {
        question: "How do you handle opt-outs?",
        answer:
          "STOP, HELP, and other keywords are processed automatically and instantly across every campaign and automation.",
      },
      {
        question: "Can I run SMS and WhatsApp from the same list?",
        answer:
          "Yes — contacts and segments are shared across every Message Tweeet Solutions channel, including WhatsApp and RCS.",
      },
    ],
  },
  {
    slug: "whatsapp-marketing",
    name: "WhatsApp Marketing",
    shortName: "WhatsApp",
    tagline: "Rich, conversational marketing at global scale",
    description:
      "Send rich media campaigns and automate support over the world's most-used messaging app.",
    longDescription:
      "Message Tweeet Solutions' official WhatsApp Business API integration lets you send interactive catalogs, rich media, and automated flows to customers worldwide — combining the reach of the world's largest messaging platform with enterprise-grade automation and analytics.",
    icon: "MessageCircle",
    gradient: "from-accent-400 to-accent-700",
    accentColor: "accent",
    heroMetric: { label: "Countries supported", value: "180+", sub: "with local number support" },
    features: [
      {
        icon: "Layers",
        title: "Rich media campaigns",
        description:
          "Send images, video, product catalogs, and interactive buttons — not just plain text.",
      },
      {
        icon: "Workflow",
        title: "Automated flows",
        description:
          "Build conversational journeys for orders, support, and re-engagement with a visual builder.",
      },
      {
        icon: "ShieldCheck",
        title: "Verified business profile",
        description:
          "Build trust with a green-check verified profile and official WhatsApp Business API access.",
      },
      {
        icon: "Users",
        title: "Shared team inbox",
        description:
          "Route conversations to the right team member with tags, notes, and assignment rules.",
      },
      {
        icon: "Globe2",
        title: "Global template library",
        description:
          "Pre-approved, localized message templates for dozens of markets and languages.",
      },
      {
        icon: "BarChart3",
        title: "Conversation analytics",
        description:
          "Measure response time, resolution rate, and campaign ROI in one dashboard.",
      },
    ],
    benefits: [
      "Reach customers on the app they check most, with rich interactive content",
      "Automate order updates and support without losing a personal touch",
      "Sell directly in-chat with catalogs and quick-reply buttons",
      "Scale globally with local numbers and localized templates",
    ],
    useCases: [
      {
        title: "Order & shipping updates",
        description:
          "Automatically notify customers at every step from confirmation to delivery.",
      },
      {
        title: "Conversational commerce",
        description:
          "Let customers browse a catalog and check out without ever leaving the chat.",
      },
      {
        title: "Customer support deflection",
        description:
          "Resolve common questions instantly with automated flows before escalating to a human.",
      },
    ],
    stats: [
      { label: "Avg. response time", value: "<2 min" },
      { label: "Customer satisfaction", value: "94%" },
      { label: "Active business numbers", value: "40K+" },
    ],
    faqs: [
      {
        question: "Is this the official WhatsApp Business API?",
        answer:
          "Yes, Message Tweeet Solutions is an official WhatsApp Business Solution Provider, giving you verified access at scale.",
      },
      {
        question: "Do message templates need approval?",
        answer:
          "Outbound marketing templates require WhatsApp approval, which we submit and manage on your behalf — typically approved within 24 hours.",
      },
      {
        question: "Can customers reply and reach a real person?",
        answer:
          "Absolutely. Every conversation can be handed off from automation to your live team inbox at any point.",
      },
    ],
  },
  {
    slug: "rcs-messaging",
    name: "RCS Messaging",
    shortName: "RCS",
    tagline: "The next generation of business texting",
    description:
      "Send app-like rich messaging experiences directly to Android and iOS through native messaging apps.",
    longDescription:
      "RCS (Rich Communication Services) brings branded, interactive experiences to the default messaging app on Android and modern iOS — carousels, suggested replies, and verified branding — with SMS fallback so every message still gets delivered.",
    icon: "Send",
    gradient: "from-brand-400 to-accent-500",
    accentColor: "brand",
    heroMetric: { label: "Engagement vs. SMS", value: "+40%", sub: "with rich cards & replies" },
    features: [
      {
        icon: "Sparkles",
        title: "Branded sender profile",
        description:
          "Show your logo, name, and verification badge directly in the recipient's inbox.",
      },
      {
        icon: "Layers",
        title: "Rich carousels",
        description:
          "Showcase multiple products or options in a swipeable, app-like carousel card.",
      },
      {
        icon: "MousePointerClick",
        title: "Suggested actions",
        description:
          "Add tappable quick replies and buttons that drive one-tap engagement.",
      },
      {
        icon: "ShieldCheck",
        title: "Automatic SMS fallback",
        description:
          "If RCS isn't supported on a device, messages automatically fall back to SMS — nothing lost.",
      },
      {
        icon: "BarChart3",
        title: "Read receipts & typing indicators",
        description:
          "Get real engagement signals with delivered, read, and typing indicator events.",
      },
      {
        icon: "Zap",
        title: "Unified campaign builder",
        description:
          "Build once in the same editor used for SMS and WhatsApp — RCS is just another channel.",
      },
    ],
    benefits: [
      "Stand out with verified branding directly inside the native messaging app",
      "Drive higher engagement with interactive cards, carousels, and quick replies",
      "Never lose a message with automatic, seamless SMS fallback",
      "Launch fast using the same lists, segments, and automations as SMS",
    ],
    useCases: [
      {
        title: "Product launch carousels",
        description:
          "Showcase a full new collection in a single swipeable message with tap-to-buy actions.",
      },
      {
        title: "Interactive booking flows",
        description:
          "Let customers pick a time slot or confirm a reservation with one tap, no app required.",
      },
      {
        title: "Rich order tracking",
        description:
          "Send a live, branded delivery tracker card instead of a plain status link.",
      },
    ],
    stats: [
      { label: "Engagement lift vs SMS", value: "+40%" },
      { label: "Devices reached with fallback", value: "100%" },
      { label: "Avg. carousel CTR", value: "22%" },
    ],
    faqs: [
      {
        question: "What happens if a recipient's device doesn't support RCS?",
        answer:
          "The message automatically and instantly falls back to standard SMS, so delivery is never interrupted.",
      },
      {
        question: "Do I need separate content for RCS and SMS?",
        answer:
          "No — build one rich RCS message and we automatically generate a clean SMS fallback version.",
      },
      {
        question: "Is RCS available for iOS?",
        answer:
          "Yes, RCS is supported on modern iOS and Android devices, and coverage continues to expand as carriers roll it out.",
      },
    ],
  },
  {
    slug: "seo",
    name: "SEO",
    shortName: "SEO",
    tagline: "Rank higher, sustainably",
    description:
      "Technical audits, keyword strategy, and content optimization that compound your organic traffic.",
    longDescription:
      "Message Tweeet Solutions SEO combines automated technical audits, competitive keyword research, and content optimization guidance into one workflow — so your team can prioritize the fixes and content that actually move rankings, backed by clear before/after reporting.",
    icon: "Search",
    gradient: "from-brand-600 to-brand-400",
    accentColor: "brand",
    heroMetric: { label: "Avg. organic traffic growth", value: "+186%", sub: "in 6 months" },
    features: [
      {
        icon: "Search",
        title: "Automated site audits",
        description:
          "Crawl your entire site to surface technical issues, ranked by projected impact.",
      },
      {
        icon: "Filter",
        title: "Keyword opportunity engine",
        description:
          "Discover high-intent, winnable keywords based on your current authority and competitors.",
      },
      {
        icon: "LineChart",
        title: "Rank tracking",
        description:
          "Monitor daily rankings across search engines, locations, and devices in one dashboard.",
      },
      {
        icon: "Sparkles",
        title: "Content optimization",
        description:
          "Get on-page recommendations that align content with what's actually ranking today.",
      },
      {
        icon: "Globe2",
        title: "Backlink monitoring",
        description:
          "Track new and lost backlinks and identify high-value link opportunities.",
      },
      {
        icon: "BarChart3",
        title: "Executive reporting",
        description:
          "Auto-generated reports that tie SEO work directly to traffic and revenue impact.",
      },
    ],
    benefits: [
      "Fix the technical issues that matter most, prioritized by projected impact",
      "Find winnable keywords instead of guessing what to target",
      "Track progress with clear before/after reporting your team will actually read",
      "Build sustainable, compounding organic traffic instead of one-off spikes",
    ],
    useCases: [
      {
        title: "Technical SEO cleanup",
        description:
          "Identify and fix crawl errors, slow pages, and indexation issues holding back rankings.",
      },
      {
        title: "Content gap analysis",
        description:
          "Find topics competitors rank for that you don't, prioritized by traffic potential.",
      },
      {
        title: "Local SEO & multi-location",
        description:
          "Manage rankings and listings across dozens or hundreds of locations from one dashboard.",
      },
    ],
    stats: [
      { label: "Avg. traffic growth", value: "+186%" },
      { label: "Keywords tracked", value: "2M+" },
      { label: "Avg. time to page 1", value: "4.2 mo" },
    ],
    faqs: [
      {
        question: "How long until we see results?",
        answer:
          "Most customers see meaningful ranking movement within 60-90 days, with compounding growth over 6-12 months.",
      },
      {
        question: "Do you write content for us?",
        answer:
          "Message Tweeet Solutions provides optimization guidance and briefs; you can use your own writers or our partner network.",
      },
      {
        question: "Can it handle multi-location or international sites?",
        answer:
          "Yes, our rank tracking and audits support unlimited locations, languages, and regional search engines.",
      },
    ],
  },
  {
    slug: "smo",
    name: "SMO",
    shortName: "Social Optimization",
    tagline: "Grow and manage every social channel from one place",
    description:
      "Plan, publish, and optimize social content across every platform with performance insights built in.",
    longDescription:
      "Social Media Optimization in Message Tweeet Solutions brings scheduling, content optimization, and cross-platform analytics together so your team can plan a month of content in an afternoon and know exactly what's working — without hopping between five different apps.",
    icon: "Share2",
    gradient: "from-accent-500 to-accent-300",
    accentColor: "accent",
    heroMetric: { label: "Avg. engagement lift", value: "+92%", sub: "across all channels" },
    features: [
      {
        icon: "Layers",
        title: "Unified content calendar",
        description:
          "Plan and schedule posts across every major platform from a single visual calendar.",
      },
      {
        icon: "Sparkles",
        title: "AI caption assist",
        description:
          "Generate on-brand captions, hashtags, and post variations in seconds.",
      },
      {
        icon: "Clock",
        title: "Optimal send-time engine",
        description:
          "Automatically schedule posts when your specific audience is most likely to engage.",
      },
      {
        icon: "BarChart3",
        title: "Cross-platform analytics",
        description:
          "Compare performance across every channel side-by-side in one clean dashboard.",
      },
      {
        icon: "Users",
        title: "Social listening",
        description:
          "Track brand mentions, comments, and DMs across platforms from a shared inbox.",
      },
      {
        icon: "TrendingUp",
        title: "Trend detection",
        description:
          "Surface trending topics and formats relevant to your audience before they peak.",
      },
    ],
    benefits: [
      "Plan and publish an entire month of content in a single sitting",
      "Post at the exact moment your audience is most active, automatically",
      "Understand what's actually working with unified, cross-platform analytics",
      "Never miss a comment or DM with a shared social inbox for the whole team",
    ],
    useCases: [
      {
        title: "Multi-brand content teams",
        description:
          "Manage separate calendars, approvals, and analytics for multiple brands or clients.",
      },
      {
        title: "Community management at scale",
        description:
          "Respond to comments and DMs across platforms from one shared, assignable inbox.",
      },
      {
        title: "Campaign performance reporting",
        description:
          "Automatically compile cross-platform results into a shareable report for stakeholders.",
      },
    ],
    stats: [
      { label: "Avg. engagement lift", value: "+92%" },
      { label: "Posts scheduled monthly", value: "3.1M+" },
      { label: "Platforms supported", value: "9" },
    ],
    faqs: [
      {
        question: "Which platforms are supported?",
        answer:
          "Instagram, Facebook, X, LinkedIn, TikTok, Pinterest, YouTube Shorts, Threads, and Google Business Profile.",
      },
      {
        question: "Can multiple people collaborate on approvals?",
        answer:
          "Yes, built-in approval workflows let you route drafts to stakeholders before anything goes live.",
      },
      {
        question: "Does it work for agencies managing multiple clients?",
        answer:
          "Yes — workspaces let you separate clients, permissions, and reporting cleanly under one account.",
      },
    ],
  },
];

export const stats: Stat[] = [
  { label: "Active brands", value: "12,400+", icon: "Building2" },
  { label: "Messages delivered monthly", value: "210M+", icon: "Send" },
  { label: "Avg. pipeline lift", value: "+267%", icon: "TrendingUp" },
  { label: "Countries served", value: "48", icon: "Globe2" },
];

export const trustLogos: string[] = [
  "Northwind Retail",
  "Vertex Health",
  "Solace Financial",
  "BrightPath Realty",
  "Loomstack",
  "Cascade Travel",
  "Faircrest Education",
  "Meridian Goods",
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "Message Tweeet Solutions replaced four separate tools for us. Our SMS and WhatsApp campaigns alone now drive nearly a third of our monthly revenue.",
    name: "Priya Nandakumar",
    role: "VP of Growth",
    company: "Northwind Retail",
    initials: "PN",
  },
  {
    quote:
      "The lead scoring and routing paid for the platform in the first month. Our sales team finally trusts the leads landing in their queue.",
    name: "Marcus Ellery",
    role: "Head of Demand Gen",
    company: "Loomstack",
    initials: "ME",
  },
  {
    quote:
      "We rolled out RCS in a week and saw engagement jump almost immediately. The fallback to SMS meant zero risk trying it.",
    name: "Sofia Marchetti",
    role: "Director of Marketing",
    company: "Cascade Travel",
    initials: "SM",
  },
  {
    quote:
      "Our organic traffic has nearly tripled since we started using the SEO audits. The prioritization is what makes it actually usable.",
    name: "David Okonkwo",
    role: "Content Lead",
    company: "Faircrest Education",
    initials: "DO",
  },
  {
    quote:
      "Having SMS, WhatsApp, and social in one dashboard means our five-person team runs campaigns that used to take fifteen people.",
    name: "Hana Kobayashi",
    role: "Marketing Manager",
    company: "Meridian Goods",
    initials: "HK",
  },
  {
    quote:
      "Support is genuinely fast and the platform ships new features constantly. It feels like it's built by people who use it themselves.",
    name: "Liam Fitzgerald",
    role: "Growth Lead",
    company: "Solace Financial",
    initials: "LF",
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    name: "Starter",
    description: "For small teams getting serious about growth marketing.",
    monthlyPrice: 79,
    yearlyPrice: 63,
    priceSuffix: "/mo",
    featured: false,
    features: [
      "Up to 2,500 contacts",
      "SMS + WhatsApp messaging",
      "Lead capture forms",
      "Basic automations",
      "Email support",
      "1 team seat",
    ],
    cta: "Start free trial",
  },
  {
    name: "Growth",
    description: "For teams ready to scale across every channel.",
    monthlyPrice: 249,
    yearlyPrice: 199,
    priceSuffix: "/mo",
    featured: true,
    features: [
      "Up to 25,000 contacts",
      "SMS, WhatsApp & RCS messaging",
      "AI lead scoring & routing",
      "SEO audits & rank tracking",
      "Social media optimization",
      "Advanced automations",
      "Priority support",
      "10 team seats",
    ],
    cta: "Start free trial",
  },
  {
    name: "Enterprise",
    description: "For organizations with custom scale and compliance needs.",
    monthlyPrice: null,
    yearlyPrice: null,
    priceSuffix: "",
    featured: false,
    features: [
      "Unlimited contacts",
      "All channels + custom integrations",
      "Dedicated success manager",
      "Custom SLAs & onboarding",
      "SSO & advanced permissions",
      "Unlimited team seats",
    ],
    cta: "Talk to sales",
  },
];

export const faqs: FAQItem[] = [
  {
    question: "What is Message Tweeet Solutions?",
    answer:
      "Message Tweeet Solutions is an all-in-one growth marketing platform that unifies lead generation, SMS, WhatsApp, RCS messaging, SEO, and social media optimization so your team can run every channel from a single dashboard.",
  },
  {
    question: "Do I need to be technical to use it?",
    answer:
      "Not at all. Message Tweeet Solutions is built for marketing teams with no-code builders for forms, campaigns, and automations. Our onboarding team helps you get set up in your first week.",
  },
  {
    question: "Can I try Message Tweeet Solutions before committing?",
    answer:
      "Yes — every plan starts with a 14-day free trial, no credit card required, so you can test real campaigns before you buy.",
  },
  {
    question: "Does Message Tweeet Solutions integrate with my existing tools?",
    answer:
      "Message Tweeet Solutions natively integrates with major CRMs, e-commerce platforms, ad networks, and analytics tools, plus an open API and webhooks for anything custom.",
  },
  {
    question: "Is my customer data secure?",
    answer:
      "Yes. Message Tweeet Solutions is SOC 2 Type II compliant with enterprise-grade encryption in transit and at rest, and supports SSO and granular permissions on higher-tier plans.",
  },
  {
    question: "Can I switch plans or cancel anytime?",
    answer:
      "Absolutely. You can upgrade, downgrade, or cancel your plan at any time from your account settings — no long-term contracts required on Starter or Growth.",
  },
];

export const industries: Industry[] = [
  {
    icon: "ShoppingBag",
    name: "E-commerce & Retail",
    description: "Recover carts, drive repeat purchases, and personalize every touchpoint.",
  },
  {
    icon: "Building2",
    name: "Real Estate",
    description: "Capture and qualify buyer leads instantly, then nurture with automated flows.",
  },
  {
    icon: "Stethoscope",
    name: "Healthcare",
    description: "Cut no-shows with reminders and keep patients engaged, compliantly.",
  },
  {
    icon: "GraduationCap",
    name: "Education",
    description: "Boost enrollment with multi-channel outreach to prospective students.",
  },
  {
    icon: "Landmark",
    name: "Financial Services",
    description: "Build trust with verified, compliant messaging across every channel.",
  },
  {
    icon: "Plane",
    name: "Travel & Hospitality",
    description: "Send rich booking confirmations, offers, and itinerary updates that convert.",
  },
];

export const howItWorksSteps = [
  {
    step: "01",
    title: "Connect your channels",
    description:
      "Link your website, number, and social accounts in minutes with guided, no-code setup.",
  },
  {
    step: "02",
    title: "Capture & segment",
    description:
      "Turn visitors into scored, segmented leads with smart forms and enrichment.",
  },
  {
    step: "03",
    title: "Automate & message",
    description:
      "Launch SMS, WhatsApp, RCS, and social campaigns from one visual builder.",
  },
  {
    step: "04",
    title: "Optimize with data",
    description:
      "Track attribution and let built-in insights tell you what to double down on.",
  },
];

export const blogPosts: BlogPost[] = [
  {
    slug: "sms-vs-email-open-rates-2026",
    title: "SMS vs. Email in 2026: Why the Open-Rate Gap Keeps Growing",
    excerpt:
      "New data shows SMS open rates holding near 98% while email continues to slide. Here's what that means for your channel mix.",
    category: "SMS Marketing",
    date: "Aug 4, 2026",
    readTime: "6 min read",
    author: "Rhea Castillo",
    content: [
      "Email open rates have hovered between 18-22% for years, while SMS has consistently delivered open rates north of 95%. In 2026, that gap is only becoming more pronounced as inbox competition intensifies.",
      "The reason isn't complicated: people check their phones on average more than 90 times a day, and text notifications are rarely ignored the way promotional emails are. For time-sensitive offers, appointment reminders, and cart recovery, that immediacy translates directly into revenue.",
      "That doesn't mean email is dead — it remains a strong channel for long-form nurture and content distribution. But brands that treat SMS as an afterthought are leaving significant, easily recoverable revenue on the table.",
      "The teams seeing the best results are the ones blending channels intelligently: using SMS for urgent, high-intent moments and email for depth and storytelling, all triggered from the same customer data.",
    ],
  },
  {
    slug: "what-is-rcs-messaging",
    title: "What Is RCS Messaging? A Practical Guide for Marketers",
    excerpt:
      "RCS is quietly becoming one of the biggest opportunities in mobile marketing. Here's how it works and how to get started.",
    category: "RCS Messaging",
    date: "Jul 22, 2026",
    readTime: "8 min read",
    author: "Tomas Reyes",
    content: [
      "RCS, or Rich Communication Services, is the modern successor to SMS — bringing read receipts, typing indicators, high-resolution media, and interactive carousels directly into the native messaging app on supported devices.",
      "For marketers, the appeal is obvious: RCS messages look and feel like a branded app experience, complete with your logo, verified name, and tappable buttons, all without requiring the recipient to download anything.",
      "Adoption has accelerated as major carriers and device makers align around the standard, and unsupported devices automatically fall back to plain SMS, so there's no risk of message loss during the transition.",
      "Getting started typically means partnering with a platform that already has carrier relationships and template approval processes in place, so you can launch rich campaigns without navigating the technical complexity yourself.",
    ],
  },
  {
    slug: "lead-scoring-models-that-work",
    title: "5 Lead Scoring Models That Actually Predict Revenue",
    excerpt:
      "Most lead scoring setups are guesswork dressed up as data. Here are five models proven to correlate with closed revenue.",
    category: "Lead Generation",
    date: "Jul 9, 2026",
    readTime: "7 min read",
    author: "Priya Nandakumar",
    content: [
      "Traditional lead scoring often rewards vanity behavior — a downloaded ebook, a newsletter click — without any real correlation to whether that lead ever becomes a customer.",
      "The models that actually work start from closed-won data: what did your best customers do before they bought? From there, you can weight behaviors and firmographic attributes based on their real predictive power rather than intuition.",
      "The five approaches worth testing are: negative scoring for disqualifying behavior, decay-based scoring that ages out stale engagement, account-level scoring for B2B, intent-based scoring using on-site signals, and hybrid models that blend fit and behavior.",
      "Whichever model you choose, the key is revisiting it quarterly against actual closed-won data — a scoring model set once and never audited tends to drift out of alignment with reality within a few months.",
    ],
  },
  {
    slug: "whatsapp-business-api-checklist",
    title: "The WhatsApp Business API Launch Checklist",
    excerpt:
      "Everything you need before you send your first WhatsApp campaign — from verification to template approval.",
    category: "WhatsApp Marketing",
    date: "Jun 27, 2026",
    readTime: "5 min read",
    author: "Hana Kobayashi",
    content: [
      "Launching on the WhatsApp Business API involves a few more steps than SMS, but the payoff — rich media, global reach, and high trust — is worth the setup time.",
      "Start with business verification: you'll need a registered business name, website, and Facebook Business Manager account in good standing before WhatsApp will approve your profile.",
      "Next, prepare your message templates. Any outbound marketing message needs pre-approval, so draft your top campaigns early and submit them in parallel with verification to avoid delays.",
      "Finally, plan your opt-in flow. WhatsApp requires clear, explicit opt-in before you can message a customer — the strongest performing brands collect this at checkout or via a simple SMS-to-WhatsApp opt-in flow.",
    ],
  },
  {
    slug: "technical-seo-audit-checklist",
    title: "The 12-Point Technical SEO Audit Every Site Needs",
    excerpt:
      "Before you write another blog post, make sure your site can actually rank. Here's the technical checklist we run for every customer.",
    category: "SEO",
    date: "Jun 14, 2026",
    readTime: "9 min read",
    author: "David Okonkwo",
    content: [
      "Content is only as good as the technical foundation it sits on. A site with crawl errors, slow load times, or broken indexation will underperform no matter how good the writing is.",
      "Our audit starts with crawlability: are important pages actually being discovered and indexed? From there we check Core Web Vitals, mobile usability, structured data, and internal linking depth.",
      "Duplicate content and canonicalization issues are among the most common — and most damaging — problems we find, often silently splitting ranking signals across multiple URLs.",
      "The goal of any technical audit isn't a giant list of issues; it's a prioritized list ranked by projected impact, so your team fixes the handful of things that will actually move rankings first.",
    ],
  },
  {
    slug: "social-content-calendar-that-scales",
    title: "How to Build a Social Content Calendar That Actually Scales",
    excerpt:
      "Most content calendars fall apart at month three. Here's the framework growth teams use to keep publishing consistently.",
    category: "Social Optimization",
    date: "May 30, 2026",
    readTime: "6 min read",
    author: "Liam Fitzgerald",
    content: [
      "The biggest reason content calendars collapse isn't lack of ideas — it's lack of a repeatable system. Teams start strong with a burst of creativity and burn out once the backlog runs dry.",
      "A scalable calendar separates content into pillars — educational, product, community, and trend-driven — and assigns a rough cadence to each, so you're never starting from a blank page.",
      "Batching production is the second unlock: dedicating one focused block per week to create a month's worth of core assets, then using AI-assisted variation to adapt them per platform.",
      "Finally, treat the calendar as a living document informed by analytics — double down on formats and topics that are working, and retire the ones that consistently underperform.",
    ],
  },
];
