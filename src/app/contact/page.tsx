import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/contact/ContactSection";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Contact",
  description: "Get in touch with Esha to discuss your next digital project.",
  path: "/contact",
});

export default function ContactPage() {
  return <ContactSection />;
}
