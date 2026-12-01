import { AdvantagesSection } from "@/features/home/components/advantages-section";
import { ClientStrip } from "@/features/home/components/client-strip";
import { HeroSection } from "@/features/home/components/hero-section";
import { ProcessSection } from "@/features/home/components/process-section";
import { ProductHighlights } from "@/features/home/components/product-highlights";
import { QuoteSection } from "@/features/home/components/quote-section";
import { TestimonialSection } from "@/features/home/components/testimonial-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProductHighlights />
      <AdvantagesSection />
      <ProcessSection />
      <ClientStrip />
      <TestimonialSection />
      <QuoteSection />
    </>
  );
}
