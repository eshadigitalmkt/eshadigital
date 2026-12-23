import type { ServiceItem } from "@/types";

// Images reuse hero shots for now — swap per service when final visuals are ready.
export const SERVICES: ServiceItem[] = [
  {
    id: "branding",
    slug: "branding",
    title: "Branding",
    summary: "Logos, identity systems and brand guidelines.",
    description:
      "We shape how your business looks, sounds and feels — so customers recognise you instantly and remember you after.",
    deliverables: ["Logo design", "Colour & typography system", "Brand guidelines", "Stationery & social kits"],
    outcomes: ["A consistent, professional identity", "Instant recognition across every channel"],
    image: "/images/hero/hero-branding.jpg",
  },
  {
    id: "social-media",
    slug: "social-media",
    title: "Social Media",
    summary: "Content, community and campaigns that convert.",
    description:
      "We plan, create and manage content that keeps your brand active, builds a loyal community and turns followers into customers.",
    deliverables: ["Monthly content calendar", "Reels, posts & stories", "Community management", "Monthly performance report"],
    outcomes: ["Steady growth in reach and followers", "More enquiries from your social pages"],
    image: "/images/hero/hero-social.jpg",
  },
  {
    id: "marketing",
    slug: "marketing",
    title: "Marketing",
    summary: "Strategy and campaigns that grow your reach.",
    description:
      "We build a practical marketing plan around your goals and run the campaigns that put your business in front of the right people.",
    deliverables: ["Marketing strategy", "Campaign planning", "Email & funnels", "Analytics & tracking"],
    outcomes: ["A clear plan with measurable goals", "Campaigns that bring in real customers"],
    image: "/images/hero/hero-marketing.jpg",
  },
  {
    id: "web-development",
    slug: "web-development",
    title: "Web Development",
    summary: "Fast, high-converting websites built to rank.",
    description:
      "We design and build websites that load fast, look great on every device and are built to turn visitors into enquiries.",
    deliverables: ["UI/UX design", "Responsive development", "Easy-to-edit CMS", "Speed & on-page SEO"],
    outcomes: ["A website that works as your best salesperson", "Higher trust and more conversions"],
    image: "/images/hero/hero-websites.jpg",
  },
  {
    id: "app-development",
    slug: "app-development",
    title: "App Development",
    summary: "Mobile apps your customers love to use.",
    description:
      "From idea to app store, we design and build mobile apps that are simple to use and keep your customers coming back.",
    deliverables: ["iOS & Android apps", "UX & interface design", "Backend & integrations", "Launch & ongoing support"],
    outcomes: ["A polished app on both stores", "Better customer engagement and retention"],
    image: "/images/hero/hero-mobile-shop.jpg",
  },
  {
    id: "seo",
    slug: "search-engine-optimization",
    title: "Search Engine Optimization",
    summary: "Rank higher and bring in organic traffic.",
    description:
      "We improve your website so it shows up when customers search on Google — bringing in steady traffic without paying for every click.",
    deliverables: ["Technical SEO audit", "Keyword & content strategy", "Local SEO & Google Business", "Link building"],
    outcomes: ["Higher Google rankings", "Consistent organic leads month after month"],
    image: "/images/hero/hero-creative.jpg",
  },
  {
    id: "ppc",
    slug: "paid-advertising",
    title: "Paid Advertising (PPC)",
    summary: "Ads that turn budget into measurable ROI.",
    description:
      "We set up and manage ads on Google and Meta that reach ready-to-buy customers, with every rupee tracked and optimised.",
    deliverables: ["Google Ads", "Meta (Facebook & Instagram) Ads", "Landing page guidance", "Conversion tracking"],
    outcomes: ["Leads from day one", "Clear reporting on cost per enquiry"],
    image: "/images/hero/hero-ecomm.jpg",
  },
];
