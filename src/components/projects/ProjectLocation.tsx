import type { ProjectRecord } from "@/data/projects";
import { MapLocationCard } from "@/components/ui/MapLocationCard";

export function ProjectLocation({ project }: { project: ProjectRecord }) {
  return (
    <section className="project-location project-facts__section" aria-labelledby={`location-${project.slug}`}>
      <p className="project-facts__eyebrow">Map reference</p>
      <h2 id={`location-${project.slug}`} className="project-facts__title">
        {project.mapReference.sourceLabel ?? "Location reference"}
      </h2>
      <MapLocationCard
        eyebrow="Map reference"
        title={project.mapReference.sourceLabel ?? project.name}
        description="Explore the map reference supplied for this development."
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
