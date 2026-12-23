export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  deliverables: string[];
  outcomes: string[];
  image: string;
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  client?: string;
  year?: string;
  tags: string[];
  coverImage: string;
  gallery: string[];
  challenge: string;
  approach: string;
  results: { value: string; label: string }[];
}

export interface ClientItem {
  id: string;
  name: string;
  category: string;
  logoSrc?: string;
}

export interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
}
