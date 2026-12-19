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
    alt: "Illustrative aerial view of rural fields and development plots in India",
    disclosure: "Illustrative image only; this is not a photograph of this development.",
    source: "Unsplash — Ravisankar S, photo G_Xd4FOfTE8",
  },
  "illustrative-landscaped-road": {
    path: "/assets/infrastructure-road.webp",
    alt: "Illustrative tree-lined road in a green setting",
    disclosure: "Illustrative image only; this is not a photograph of this development.",
    source: "Unsplash — Praswin Prakashan, photo oSmMZ3Gn_UE",
  },
  "illustrative-residential-area": {
    path: "/assets/why-community.webp",
    alt: "Illustrative residential area with low-rise buildings and trees",
    disclosure: "Illustrative image only; this is not a photograph of this development.",
    source: "Pexels — Soundarapandian MS, photo 33242533",
  },
  "illustrative-residential-home": {
    path: "/assets/about-residence.webp",
    alt: "Illustrative modern residence surrounded by greenery",
    disclosure: "Illustrative image only; this does not depict a verified Spoorthy development.",
    source: "Pexels — Trust Stone, photo 38816767",
  },
} as const satisfies Record<string, ProjectImageAsset>;

export type ProjectImageId = keyof typeof PROJECT_IMAGE_REGISTRY;
