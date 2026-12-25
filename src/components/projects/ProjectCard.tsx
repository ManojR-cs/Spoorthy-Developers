import Link from "next/link";
import type { ProjectRecord } from "@/data/projects";
import { ProjectImage } from "@/components/projects/ProjectImage";

export function ProjectCard({ project, index = 0, reveal = true }: { project: ProjectRecord; index?: number; reveal?: boolean }) {
  const layout = index % 5;
  return (
    <article className={`project-card project-card--portfolio project-card--layout-${layout}`} data-reveal={reveal ? "up" : undefined}>
      <Link href={`/projects/${project.slug}`} className="project-card__link">
        <ProjectImage project={project} imageId={project.images[1] ?? project.images[0]} variant="card" sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 42vw" />
        <div className="project-card__copy">
          <p className="project-card__eyebrow">Development</p>
          <h2 className="project-card__title">{project.name}</h2>
          <span className="project-card__more">Explore development</span>
        </div>
      </Link>
    </article>
  );
}
