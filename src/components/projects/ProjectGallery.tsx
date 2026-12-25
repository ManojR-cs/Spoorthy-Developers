import type { ProjectRecord } from "@/data/projects";
import { InfiniteProjectGallery, type GalleryDirection } from "@/components/projects/InfiniteProjectGallery";

export function ProjectGallery({
  project,
  direction,
}: {
  project: ProjectRecord;
  direction: GalleryDirection;
}) {
  const imageIds = project.images;
  if (imageIds.length === 0) return null;

  return (
    <section id="project-gallery" className="project-image-gallery" aria-labelledby="project-image-gallery-title">
      <div className="project-image-gallery__heading">
        <div>
          <p className="project-eyebrow">Visual references</p>
          <h2 id="project-image-gallery-title" className="font-display">A closer look</h2>
        </div>
      </div>
      <InfiniteProjectGallery
        imageIds={imageIds}
        projectName={project.name}
        direction={direction}
        interactive
      />
    </section>
  );
}
