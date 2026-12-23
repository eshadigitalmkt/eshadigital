import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CTASection } from "@/components/sections/home/CTASection";
import { ProjectDetail } from "@/components/sections/work/ProjectDetail";
import { getProjectBySlug, PROJECTS } from "@/data/work";
import { createPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  return createPageMetadata({
    title: project?.title ?? slug,
    description:
      project?.summary ?? `Project case study details for ${slug}.`,
    path: `/work/${slug}`,
    image: project?.coverImage,
  });
}

export default async function WorkDetailPage({
  params,
}: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const next = PROJECTS[(index + 1) % PROJECTS.length];
  return (
    <>
      <ProjectDetail key={slug} project={PROJECTS[index]} next={next} />
      <CTASection
        headline={["Let’s", "talk."]}
        description="Want results like these for your business? Tell us where you want to grow and we’ll show you how."
        ctaLabel="Schedule a free consultation"
      />
    </>
  );
}
