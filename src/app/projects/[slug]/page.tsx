import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getProjectBySlug, PROJECTS } from "@/data/projects";
import { ProjectDetailTemplate } from "@/components/projects/ProjectDetailTemplate";

export function generateStaticParams() {
  return PROJECTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: project.seo.title,
    description: project.seo.description,
    openGraph: {
      type: "website",
      siteName: "Spoorthy Developers",
      title: project.seo.title,
      description: project.seo.description,
    },
    twitter: {
      card: "summary",
      title: project.seo.title,
      description: project.seo.description,
    },
    robots: { index: project.seo.publicationStatus === "public", follow: true },
    ...(process.env.NEXT_PUBLIC_SITE_URL
      ? { alternates: { canonical: `/projects/${project.slug}` } }
      : {}),
  };
}

async function ProjectDetailContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  return <ProjectDetailTemplate project={project} />;
}

function ProjectDetailLoading() {
  return (
    <main className="projects-page project-detail-page">
      <section className="project-detail container-editorial" aria-busy="true" aria-label="Loading development details">
        <div className="project-detail__intro">
          <p className="project-eyebrow">Spoorthy Developers · Development</p>
          <p className="project-detail__title font-display" role="status">Loading development details</p>
        </div>
        <div className="project-route-loading" aria-hidden="true">
          <div className="project-route-loading__image" />
          <div className="project-route-loading__lines" />
        </div>
      </section>
    </main>
  );
}

export default function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<ProjectDetailLoading />}>
      <ProjectDetailContent params={params} />
    </Suspense>
  );
}
