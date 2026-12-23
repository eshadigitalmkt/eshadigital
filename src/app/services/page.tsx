import type { Metadata } from "next";
import { AboutBrands } from "@/components/sections/about/AboutBrands";
import { CTASection } from "@/components/sections/home/CTASection";
import { ServicesCards } from "@/components/sections/services/ServicesCards";
import { ServicesHero } from "@/components/sections/services/ServicesHero";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Services",
  description:
    "Branding, social media, marketing, web and app development, SEO and paid ads — everything your business needs to grow online.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesCards />
      <AboutBrands />
      <CTASection
        headline={["Let’s", "build", "it."]}
        description="Not sure which service fits? Tell us about your business and we’ll recommend the right mix to help you grow."
        ctaLabel="Schedule a free consultation"
      />
    </>
  );
}
