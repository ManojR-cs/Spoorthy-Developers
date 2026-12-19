import Link from "next/link";
import type { ProjectRecord } from "@/data/projects";
import { ProjectImage } from "@/components/projects/ProjectImage";

export function ProjectCard({ project }: { project: ProjectRecord }) {
  return (
    <article className="project-card" data-reveal="up">
      <Link href={`/projects/${project.slug}`} className="project-card__link">
        <ProjectImage project={project} variant="card" />
        <div className="project-card__copy">
          <p className="project-card__eyebrow">Development</p>
          <h2 className="project-card__title">{project.name}</h2>
          <span className="project-card__more">View project information</span>
        </div>
      </Link>
    </article>
  );
}
