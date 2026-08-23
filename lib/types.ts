export type IconName =
  | "Target"
  | "MessageSquare"
  | "MessageCircle"
  | "Send"
  | "Search"
  | "Share2"
  | "BarChart3"
  | "Zap"
  | "Users"
  | "ShieldCheck"
  | "Globe2"
  | "Workflow"
  | "Rocket"
  | "LineChart"
  | "Layers"
  | "CheckCircle2"
  | "Clock"
  | "Sparkles"
  | "Building2"
  | "ShoppingBag"
  | "Stethoscope"
  | "GraduationCap"
  | "Landmark"
  | "Plane"
  | "Filter"
  | "Inbox"
  | "MousePointerClick"
  | "TrendingUp";

export interface ProductFeature {
  icon: IconName;
  title: string;
  description: string;
}

export interface ProductUseCase {
  title: string;
  description: string;
}

export interface ProductStat {
  label: string;
  value: string;
}

export interface Product {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  longDescription: string;
  icon: IconName;
  gradient: string;
  accentColor: string;
  heroMetric: { label: string; value: string; sub: string };
  features: ProductFeature[];
  benefits: string[];
  useCases: ProductUseCase[];
  stats: ProductStat[];
  faqs: { question: string; answer: string }[];
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
}

export interface PricingPlan {
  name: string;
  description: string;
  monthlyPrice: number | null;
  yearlyPrice: number | null;
  priceSuffix: string;
  featured: boolean;
  features: string[];
  cta: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Industry {
  icon: IconName;
  name: string;
  description: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  content: string[];
}

export interface Stat {
  label: string;
  value: string;
  icon: IconName;
}
