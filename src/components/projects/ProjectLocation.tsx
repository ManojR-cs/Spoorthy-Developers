import type { ProjectRecord } from "@/data/projects";
import { MapLocationCard } from "@/components/ui/MapLocationCard";

export function ProjectLocation({ project }: { project: ProjectRecord }) {
  return (
    <section className="project-location project-facts__section" aria-labelledby={`location-${project.slug}`}>
      <p className="project-facts__eyebrow">Location reference</p>
      <h2 id={`location-${project.slug}`} className="project-facts__title">Google Maps reference</h2>
      {project.mapReference.sourceLabel ? (
        <p className="project-facts__label">Source label: {project.mapReference.sourceLabel}</p>
      ) : null}
      <MapLocationCard
        eyebrow="Unverified project reference"
        title={project.mapReference.sourceLabel ?? project.name}
        description="Map reference provided; exact project location pending confirmation. This reference does not establish the development address or boundary."
        actions={[
          {
            href: project.mapReference.url,
            label: "Open in Google Maps",
            event: "google_maps_reference_click",
            projectSlug: project.slug,
          },
        ]}
      />
    </section>
  );
}
