import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { FaqAccordion } from "@/components/sections/home/FaqAccordion";
import { FAQS } from "@/data/faqs";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export function FaqSection() {
  return (
    <section aria-labelledby="faq-heading" className="w-full py-20 sm:py-28">
      {/* SEO: FAQPage structured data for rich results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Sticky heading */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#0F4C3A] uppercase">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#F5CE0A]" />
              FAQ
            </p>
            <h2
              id="faq-heading"
              className="mt-3 font-display text-4xl leading-[1.02] tracking-tight text-[#141414] sm:text-6xl"
            >
              Questions about our services.
            </h2>
            <p className="mt-5 max-w-sm text-base text-zinc-600">
              Still have a question? Book a free call or message us on WhatsApp.
            </p>
            <Link
              href="/contact"
              data-lead
              className="mt-6 inline-flex h-12 items-center rounded-full bg-[#141414] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0F4C3A]"
            >
              Book a free call
            </Link>
          </div>

          {/* Accordion cards */}
          <div className="lg:col-span-7">
            <FaqAccordion items={FAQS} />
          </div>
        </div>
      </Container>
    </section>
  );
}
