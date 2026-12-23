import type { Metadata } from "next";
import { CTASection } from "@/components/sections/home/CTASection";
import { AboutBrands } from "@/components/sections/about/AboutBrands";
import { AboutGenerate } from "@/components/sections/about/AboutGenerate";
import { AboutHero } from "@/components/sections/about/AboutHero";
import { AboutProcess } from "@/components/sections/about/AboutProcess";
import { AboutWho } from "@/components/sections/about/AboutWho";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "About",
  description:
    "Esha Digital Marketing helps businesses grow online through strategy, creative design, websites, and digital marketing.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutWho />
      <AboutGenerate />
      <AboutBrands />
      <AboutProcess />
      <CTASection
        headline={["Let’s", "take", "it", "digital."]}
        description="Your business has potential. Whether you need a new website, better online visibility, or a complete digital marketing strategy, let’s discuss how we can help."
        ctaLabel="Schedule a free consultation"
      />
    </>
  );
}
