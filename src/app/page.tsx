import { ClientsSection } from "@/components/sections/home/ClientsSection";
import { CTASection } from "@/components/sections/home/CTASection";
import { FaqSection } from "@/components/sections/home/FaqSection";
import { HeroSection } from "@/components/sections/home/HeroSection";
import { ProcessSection } from "@/components/sections/home/ProcessSection";
import { ServicesSection } from "@/components/sections/home/ServicesSection";
import { TestimonialsSection } from "@/components/sections/home/TestimonialsSection";
import { WorkSection } from "@/components/sections/home/WorkSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ClientsSection />
      <WorkSection />
      <ProcessSection />
      <ServicesSection />
      <TestimonialsSection />
      <FaqSection />
      <CTASection />
    </>
  );
}
