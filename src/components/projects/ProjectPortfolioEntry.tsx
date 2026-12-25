import Link from "next/link";
import type { ProjectRecord } from "@/data/projects";
import { InfiniteProjectGallery, type GalleryDirection } from "@/components/projects/InfiniteProjectGallery";

export function ProjectPortfolioEntry({ project, index }: { project: ProjectRecord; index: number }) {
  const direction: GalleryDirection = index % 2 === 0 ? "left" : "right";
  const sourceLocation = project.locality?.verification === "verified"
    ? project.locality.value
    : project.mapReference.sourceLabel?.replace(/, Karnataka(?: \d{6})?$/i, "");
  const locationSummary = `Location: ${sourceLocation ?? "Tumakuru"}`;

  return (
    <article className="project-portfolio-entry" aria-labelledby={`portfolio-${project.slug}`}>
      <div className="project-portfolio-entry__info">
        <h2 id={`portfolio-${project.slug}`} className="font-display">{project.name}</h2>
        <p className="project-portfolio-entry__location">{locationSummary}</p>
        <Link className="project-portfolio-entry__link" href={`/projects/${project.slug}`}>View Project</Link>
      </div>
      <InfiniteProjectGallery
        imageIds={project.images}
        projectName={project.name}
        direction={direction}
      />
    </article>
  );
}
