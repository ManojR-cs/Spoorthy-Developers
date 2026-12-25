export interface ProjectImageAsset {
  path: string;
  alt: string;
  disclosure: string;
  source: string;
}

/**
 * Swap these registry paths for client-supplied project photography when it is
 * approved. Project pages must never imply that an illustrative image depicts
 * the named development.
 */
export const PROJECT_IMAGE_REGISTRY = {
  "illustrative-township-aerial": {
    path: "/assets/journey-development.webp",
    alt: "Aerial view of rural fields and residential development",
    disclosure: "Illustrative image only; this is not a photograph of this development.",
    source: "Unsplash — Ravisankar S, photo G_Xd4FOfTE8",
  },
  "illustrative-landscaped-road": {
    path: "/assets/infrastructure-road.webp",
    alt: "Tree-lined road surrounded by greenery",
    disclosure: "Illustrative image only; this is not a photograph of this development.",
    source: "Unsplash — Praswin Prakashan, photo oSmMZ3Gn_UE",
  },
  "illustrative-residential-area": {
    path: "/assets/why-community.webp",
    alt: "Residential area with low-rise buildings and trees",
    disclosure: "Illustrative image only; this is not a photograph of this development.",
    source: "Pexels — Soundarapandian MS, photo 33242533",
  },
  "illustrative-residential-home": {
    path: "/assets/about-residence.webp",
    alt: "Modern residence surrounded by landscaped greenery",
    disclosure: "Illustrative image only; this does not depict a verified Spoorthy development.",
    source: "Pexels — Trust Stone, photo 38816767",
  },
  "illustrative-community-aerial": {
    path: "/assets/demo/residential-aerial-02.jpg",
    alt: "Residential neighborhood with tree-lined streets",
    disclosure: "Illustrative stock photograph only; this is not a photograph of this development.",
    source: "Pexels — Kindel Media, photo 9716237",
  },
  "illustrative-community-streets": {
    path: "/assets/demo/residential-aerial-03.jpg",
    alt: "Aerial view of residential roads and surrounding landscape",
    disclosure: "Illustrative stock photograph only; this is not a photograph of this development.",
    source: "Pexels — Derwin Edwards, photo 10854905",
  },
} as const satisfies Record<string, ProjectImageAsset>;

export type ProjectImageId = keyof typeof PROJECT_IMAGE_REGISTRY;
