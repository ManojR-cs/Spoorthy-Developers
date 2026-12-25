"use client";

import { useState } from "react";
import Image from "next/image";
import { PROJECT_IMAGE_REGISTRY } from "@/data/projectImages";
import type { ProjectRecord } from "@/data/projects";
import type { ProjectImageId } from "@/data/projectImages";

interface ProjectImageProps {
  project: ProjectRecord;
  imageId?: ProjectImageId;
  sizes?: string;
  priority?: boolean;
  variant?: "card" | "hero";
}

export function ProjectImage({
  project,
  imageId: imageIdOverride,
  sizes = "(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 38vw",
  priority = false,
  variant = "card",
}: ProjectImageProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const imageId = imageIdOverride ?? project.images[0];
  const image = imageId ? PROJECT_IMAGE_REGISTRY[imageId] : undefined;

  if (!image) return null;

  return (
    <div className={`project-image project-image--${variant}`}>
      <div className="project-image__frame">
        {imageFailed ? (
          <div className="project-image__fallback" role="img" aria-label={image.alt} />
        ) : (
          <Image
            src={image.path}
            alt={image.alt}
            fill
            priority={priority}
            sizes={sizes}
            className="project-image__asset"
            onError={() => setImageFailed(true)}
          />
        )}
      </div>
    </div>
  );
}
