import type { Metadata } from "next";
import { CTASection } from "@/components/sections/home/CTASection";
import { WorkGallery } from "@/components/sections/work/WorkGallery";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Work",
  description: "Selected brands, websites and campaigns by Esha Digital Marketing — and the results they delivered.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <WorkGallery />
      <CTASection
        headline={["Your", "brand", "next."]}
        description="Like what you see? Tell us about your business and let’s build something that gets results."
        ctaLabel="Schedule a free consultation"
      />
    </>
  );
}
