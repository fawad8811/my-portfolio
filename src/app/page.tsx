import { HomeHero } from "@/components/sections/home/hero";
import { TrustRow } from "@/components/sections/home/trust-row";
import { CapabilitiesSection } from "@/components/sections/home/capabilities";
import { FeaturedWorkSection } from "@/components/sections/home/featured-work";
import { ProcessSection } from "@/components/sections/home/process";
import { TestimonialsSection } from "@/components/sections/home/testimonials";
import { TechStackSection } from "@/components/sections/home/tech-stack";
import { PricingSection } from "@/components/sections/home/pricing";
import { FaqSection } from "@/components/sections/home/faq";
import { FinalCtaSection } from "@/components/sections/home/final-cta";

export default function Home() {
  return (
    <div className="min-h-screen bg-transparent text-zinc-900 dark:text-zinc-50">
      <HomeHero />
      <TrustRow />
      <CapabilitiesSection />
      <FeaturedWorkSection />
      <ProcessSection />
      <TestimonialsSection />
      <TechStackSection />
      <PricingSection />
      <FaqSection />
      <FinalCtaSection />
    </div>
  );
}
