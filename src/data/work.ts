import type { Project } from "@/types";

const IMG = (name: string) => `/images/hero/hero-${name}.jpg`;

// Placeholder projects, copy and figures — swap for real case studies and images.
export const PROJECTS: Project[] = [
  {
    slug: "aurelia-rebrand",
    title: "Aurelia Rebrand",
    summary: "Full brand identity and a luxury e-commerce storefront.",
    client: "Aurelia",
    year: "2025",
    tags: ["Branding", "E-Commerce"],
    coverImage: IMG("ecomm"),
    gallery: [IMG("branding"), IMG("websites"), IMG("mobile-shop"), IMG("creative")],
    challenge:
      "Aurelia had premium products but an identity that looked dated, and an online store that didn’t match the in-store experience.",
    approach:
      "We rebuilt the brand from the logo up, then designed and developed a fast, elegant storefront that carries the same luxury feel online.",
    results: [
      { value: "2.4×", label: "Online sales" },
      { value: "38%", label: "Higher conversion" },
      { value: "6 wks", label: "Brand to launch" },
    ],
  },
  {
    slug: "veloce-growth",
    title: "Veloce Growth",
    summary: "Performance marketing that tripled online revenue.",
    client: "Veloce",
    year: "2025",
    tags: ["Paid Ads", "Growth"],
    coverImage: IMG("marketing"),
    gallery: [IMG("social"), IMG("ecomm"), IMG("websites"), IMG("mobile-shop")],
    challenge:
      "Veloce was spending on ads with no clear tracking, so they couldn’t tell which campaigns were actually bringing in customers.",
    approach:
      "We set up proper conversion tracking, restructured Google and Meta campaigns around their best products, and tested creatives weekly.",
    results: [
      { value: "3×", label: "Online revenue" },
      { value: "-42%", label: "Cost per lead" },
      { value: "5.1×", label: "Return on ad spend" },
    ],
  },
  {
    slug: "kinetix-launch",
    title: "Kinetix Launch",
    summary: "Go-to-market campaign and social content system.",
    client: "Kinetix",
    year: "2024",
    tags: ["Social", "Campaign"],
    coverImage: IMG("social"),
    gallery: [IMG("creative"), IMG("marketing"), IMG("branding"), IMG("mobile-shop")],
    challenge:
      "A brand-new product with zero audience and a launch date only eight weeks away.",
    approach:
      "We planned the launch story, built a reusable content system for reels and posts, and ran a teaser-to-launch campaign across channels.",
    results: [
      { value: "120K", label: "Launch-week reach" },
      { value: "8K", label: "New followers" },
      { value: "1.9K", label: "Pre-launch sign-ups" },
    ],
  },
  {
    slug: "solara-web",
    title: "Solara Website",
    summary: "A high-converting marketing site built to rank.",
    client: "Solara",
    year: "2024",
    tags: ["Web", "SEO"],
    coverImage: IMG("websites"),
    gallery: [IMG("ecomm"), IMG("creative"), IMG("marketing"), IMG("social")],
    challenge:
      "Solara’s old site was slow, hard to update and invisible on Google for the services they offered.",
    approach:
      "We designed a clear, conversion-focused site, built it for speed, and structured every page around what their customers search for.",
    results: [
      { value: "Top 3", label: "Google rankings" },
      { value: "+180%", label: "Organic traffic" },
      { value: "0.9s", label: "Load time" },
    ],
  },
  {
    slug: "nori-identity",
    title: "Nori Identity",
    summary: "Logo, packaging and a cohesive visual language.",
    client: "Nori Studio",
    year: "2024",
    tags: ["Logo", "Packaging"],
    coverImage: IMG("branding"),
    gallery: [IMG("creative"), IMG("mobile-shop"), IMG("ecomm"), IMG("social")],
    challenge:
      "Nori was moving into retail and needed packaging that stood out on the shelf while staying true to the studio’s calm style.",
    approach:
      "We created a simple logo system, a soft colour palette and packaging templates that scale across every product line.",
    results: [
      { value: "14", label: "Products packaged" },
      { value: "1", label: "Unified brand system" },
      { value: "40+", label: "Retail stockists" },
    ],
  },
  {
    slug: "monolith-platform",
    title: "Monolith Platform",
    summary: "Web platform redesign and content strategy.",
    client: "Monolith",
    year: "2023",
    tags: ["Web", "Strategy"],
    coverImage: IMG("creative"),
    gallery: [IMG("websites"), IMG("marketing"), IMG("branding"), IMG("ecomm")],
    challenge:
      "Monolith’s platform had grown messy over the years — visitors couldn’t find what they needed and enquiries were dropping.",
    approach:
      "We mapped the content, simplified navigation, redesigned key pages and set up a content plan to keep the platform growing.",
    results: [
      { value: "+65%", label: "Enquiries" },
      { value: "-30%", label: "Bounce rate" },
      { value: "2×", label: "Time on site" },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
