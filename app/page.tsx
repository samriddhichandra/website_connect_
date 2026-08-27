import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import ProductsGrid from "@/components/ProductsGrid";
import HowItWorks from "@/components/HowItWorks";
import Industries from "@/components/Industries";
import FAQ from "@/components/FAQ";
import CTASection from "@/components/CTASection";
import { faqs } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductsGrid />
      <Stats />
      <HowItWorks />
      <Industries />
      <FAQ
        items={faqs}
        title="Frequently asked questions"
        subtitle="Everything you need to know about getting started with Message Tweet Solutions."
      />
      <CTASection />
    </>
  );
}
