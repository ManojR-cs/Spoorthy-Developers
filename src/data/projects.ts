import type { ProjectImageId } from "@/data/projectImages";

export type MapReferenceKind = "place-reference" | "coordinates-only";
export type ProjectPresentation = "photo-left" | "copy-left" | "wide-photo";

export interface ProjectRecord {
  slug: string;
  name: string;
  /** A project-specific note describing only the reference supplied in the source list. */
  sourceNote: string;
  /** Editorial layout choice; it does not describe a project feature. */
  presentation: ProjectPresentation;
  /** Unknown client content is omitted until approved and verified. */
  overview?: string;
  locality?: { value: string; verification: "verified" };
  images: readonly ProjectImageId[];
  mapReference: {
    url: string;
    kind: MapReferenceKind;
    /** A label printed in the supplied source; it is not a verified location. */
    sourceLabel?: string;
    verification: "unverified";
  };
  verifiedFeatures?: readonly string[];
  plotInformation?: string;
  pricing?: string;
  availability?: string;
  enquiryMessage: string;
  seo: {
    title: string;
    description: string;
    publicationStatus: "public";
  };
}

const unverifiedPlaceReference = (url: string, sourceLabel?: string) => ({
  url,
  kind: "place-reference" as const,
  ...(sourceLabel ? { sourceLabel } : {}),
  verification: "unverified" as const,
});

const unverifiedCoordinateReference = (url: string) => ({
  url,
  kind: "coordinates-only" as const,
  verification: "unverified" as const,
});

const illustrativeImage = "illustrative-township-aerial" as const;
const galleryImages = {
  divine: [illustrativeImage, "illustrative-landscaped-road", "illustrative-residential-home", "illustrative-community-aerial"],
  coconutGardens: [illustrativeImage, "illustrative-residential-area", "illustrative-community-streets", "illustrative-residential-home"],
  serenity: [illustrativeImage, "illustrative-landscaped-road", "illustrative-community-aerial", "illustrative-community-streets"],
  village: [illustrativeImage, "illustrative-residential-home", "illustrative-landscaped-road", "illustrative-community-streets"],
  siddhiSmartCity: ["illustrative-community-aerial", illustrativeImage, "illustrative-residential-area", "illustrative-residential-home"],
  smartCity: ["illustrative-community-streets", "illustrative-landscaped-road", "illustrative-community-aerial", "illustrative-residential-area"],
  eliteEnclave: ["illustrative-residential-home", "illustrative-residential-area", "illustrative-landscaped-road", "illustrative-community-aerial"],
  lakeViewEnclave: ["illustrative-residential-area", illustrativeImage, "illustrative-residential-home", "illustrative-community-streets"],
  grandTownship: [illustrativeImage, "illustrative-community-aerial", "illustrative-landscaped-road", "illustrative-residential-area"],
  balajiGardens: ["illustrative-residential-home", "illustrative-community-streets", illustrativeImage, "illustrative-landscaped-road"],
  vishnuVihar: ["illustrative-community-streets", "illustrative-residential-area", "illustrative-residential-home", "illustrative-community-aerial"],
  primeCounty: ["illustrative-landscaped-road", "illustrative-community-aerial", "illustrative-residential-area", illustrativeImage],
} as const satisfies Record<string, readonly ProjectImageId[]>;

function createProjectDetails(
  name: string,
  images: readonly ProjectImageId[],
  sourceNote: string,
  presentation: ProjectPresentation,
) {
  return {
    images,
    sourceNote,
    presentation,
    enquiryMessage: `Hello Spoorthy Developers, I would like to enquire about ${name}.`,
    seo: {
      title: `${name} | Spoorthy Developers`,
      description: `Project information and supplied map reference for ${name}. Contact Spoorthy Developers for verified details.`,
      publicationStatus: "public" as const,
    },
  };
}

/** Each project remains an independent record, including shared map references. */
export const PROJECTS = [
  {
    slug: "spoorthy-divine",
    name: "Spoorthy Divine",
    ...createProjectDetails(
      "Spoorthy Divine",
      galleryImages.divine,
      "The supplied list labels this record Ramohalli and includes a coordinate-style map view. Neither confirms the exact project address or boundary.",
      "photo-left",
    ),
    mapReference: {
      ...unverifiedCoordinateReference(
        "https://www.google.com/maps/@12.9051778,77.428513,226m/data=!3m1!1e3?authuser=0&entry=ttu&g_ep=EgoyMDI2MTEzMC4wIKXMDSoASAFQAw%3D%3D",
      ),
      sourceLabel: "Ramohalli",
    },
  },
  {
    slug: "spoorthy-coconut-gardens",
    name: "Spoorthy Coconut Gardens",
    ...createProjectDetails(
      "Spoorthy Coconut Gardens",
      galleryImages.coconutGardens,
      "A Myadala Amanikere, Karnataka map entry is supplied for this record. Its relationship to the development has not been verified.",
      "copy-left",
    ),
    mapReference: unverifiedPlaceReference(
      "https://www.google.com/maps/place/Myadala+Amanikere,+Karnataka/@13.3139447,77.1550671,309m/data=!3m1!1e3!4m6!3m5!1s0x3bb02b60b7cb11d7:0x8ba0b0f3629b9e07!8m2!3d13.302097!4d77.1412786!16s%2Fg%2F12hnchyqp?authuser=0&entry=ttu&g_ep=EgoyMDI2MTEzMC4wIKXMDSoASAFQAw%3D%3D",
      "Myadala Amanikere, Karnataka",
    ),
  },
  {
    slug: "spoorthy-serenity",
    name: "Spoorthy Serenity",
    ...createProjectDetails(
      "Spoorthy Serenity",
      galleryImages.serenity,
      "The source sheet gives Spoorthy Serenity its own Myadala Amanikere map link. It remains an unverified reference, not a confirmed site address.",
      "wide-photo",
    ),
    mapReference: unverifiedPlaceReference(
      "https://www.google.com/maps/place/Myadala+Amanikere,+Karnataka/@13.3130906,77.1574637,309m/data=!3m1!1e3!4m6!3m5!1s0x3bb02b60b7cb11d7:0x8ba0b0f3629b9e07!8m2!3d13.302097!4d77.1412786!16s%2Fg%2F12hnchyqp?authuser=0&entry=ttu&g_ep=EgoyMDI2MTEzMC4wIKXMDSoASAFQAw%3D%3D",
      "Myadala Amanikere, Karnataka",
    ),
  },
  {
    slug: "spoorthy-village",
    name: "Spoorthy Village",
    ...createProjectDetails(
      "Spoorthy Village",
      galleryImages.village,
      "The provided sheet includes a separate Myadala Amanikere link for Spoorthy Village; no project boundary is established by that reference.",
      "photo-left",
    ),
    mapReference: unverifiedPlaceReference(
      "https://www.google.com/maps/place/Myadala+Amanikere,+Karnataka/@13.3127095,77.1573863,309m/data=!3m1!1e3!4m6!3m5!1s0x3bb02b60b7cb11d7:0x8ba0b0f3629b9e07!8m2!3d13.302097!4d77.1412786!16s%2Fg%2F12hnchyqp?authuser=0&entry=ttu&g_ep=EgoyMDI2MTEzMC4wIKXMDSoASAFQAw%3D%3D",
      "Myadala Amanikere, Karnataka",
    ),
  },
  {
    slug: "spoorthy-siddhi-smart-city",
    name: "Spoorthy Siddhi Smart City",
    ...createProjectDetails(
      "Spoorthy Siddhi Smart City",
      galleryImages.siddhiSmartCity,
      "A Chikkahalli map entry is supplied for Spoorthy Siddhi Smart City. It is unverified, and its link also appears on a separate Spoorthy Smart City record.",
      "copy-left",
    ),
    mapReference: unverifiedPlaceReference(
      "https://www.google.com/maps/place/Chikkahalli,+Karnataka/@13.2705682,77.200085,544m/data=!3m1!1e3!4m6!3m5!1s0x3bb1d4d46179c3e3:0xb1e31b0784d1520!8m2!3d13.2685195!4d77.1988371!16s%2Fg%2F11r7px6y2?authuser=0&entry=ttu&g_ep=EgoyMDI2MTEzMC4wIKXMDSoASAFQAw%3D%3D",
      "Chikkahalli, Karnataka",
    ),
  },
  {
    slug: "spoorthy-smart-city",
    name: "Spoorthy Smart City",
    ...createProjectDetails(
      "Spoorthy Smart City",
      galleryImages.smartCity,
      "A Chikkahalli map link is listed for this record as well as the separate Spoorthy Siddhi Smart City record. The shared link does not confirm a shared site.",
      "wide-photo",
    ),
    mapReference: unverifiedPlaceReference(
      "https://www.google.com/maps/place/Chikkahalli,+Karnataka/@13.2705682,77.200085,544m/data=!3m1!1e3!4m6!3m5!1s0x3bb1d4d46179c3e3:0xb1e31b0784d1520!8m2!3d13.2685195!4d77.1988371!16s%2Fg%2F11r7px6y2?authuser=0&entry=ttu&g_ep=EgoyMDI2MTEzMC4wIKXMDSoASAFQAw%3D%3D",
      "Chikkahalli, Karnataka",
    ),
  },
  {
    slug: "spoorthy-elite-enclave",
    name: "Spoorthy Elite Enclave",
    ...createProjectDetails(
      "Spoorthy Elite Enclave",
      galleryImages.eliteEnclave,
      "The supplied map entry names Kyathasandra, Tumakuru, Karnataka 572104. This area label is unverified for the exact project location.",
      "photo-left",
    ),
    mapReference: unverifiedPlaceReference(
      "https://www.google.com/maps/place/Kyathasandra,+Tumakuru,+Karnataka+572104/@13.3042427,77.1383229,382m/data=!3m1!1e3!4m6!3m5!1s0x3bb02c7e823ed7d5:0x83e7fe2b97786809!8m2!3d13.3126714!4d77.1455681!16s%2Fg%2F1w1gzr?authuser=0&entry=ttu&g_ep=EgoyMDI2MTEzMC4wIKXMDSoASAFQAw%3D%3D",
      "Kyathasandra, Tumakuru, Karnataka 572104",
    ),
  },
  {
    slug: "spoorthy-lake-view-enclave",
    name: "Spoorthy Lake View Enclave",
    ...createProjectDetails(
      "Spoorthy Lake View Enclave",
      galleryImages.lakeViewEnclave,
      "The reference sheet provides a coordinates-style map view for this record; it does not provide a confirmed locality or boundary.",
      "copy-left",
    ),
    mapReference: unverifiedCoordinateReference(
      "https://www.google.com/maps/@13.2767372,77.1350883,679m/data=!3m1!1e3?authuser=0&entry=ttu&g_ep=EgoyMDI2MTEzMC4wIKXMDSoASAFQAw%3D%3D",
    ),
  },
  {
    slug: "spoorthy-grand-township",
    name: "Spoorthy Grand Township",
    ...createProjectDetails(
      "Spoorthy Grand Township",
      galleryImages.grandTownship,
      "The submitted map link for Spoorthy Grand Township is a coordinates-style view, not a verified project address.",
      "wide-photo",
    ),
    mapReference: unverifiedCoordinateReference(
      "https://www.google.com/maps/@13.4665263,77.0288402,1196m/data=!3m1!1e3?authuser=0&entry=ttu&g_ep=EgoyMDI2MTEzMC4wIKXMDSoASAFQAw%3D%3D",
    ),
  },
  {
    slug: "spoorthy-balaji-gardens",
    name: "Spoorthy Balaji Gardens",
    ...createProjectDetails(
      "Spoorthy Balaji Gardens",
      galleryImages.balajiGardens,
      "Spoorthy Balaji Gardens has a coordinates-style reference in the supplied map list. Its exact location remains unconfirmed.",
      "photo-left",
    ),
    mapReference: unverifiedCoordinateReference(
      "https://www.google.com/maps/@13.2980254,77.0998868,256m/data=!3m1!1e3?authuser=0&entry=ttu&g_ep=EgoyMDI2MTEzMC4wIKXMDSoASAFQAw%3D%3D",
    ),
  },
  {
    slug: "spoorthy-vishnu-vihar",
    name: "Spoorthy Vishnu Vihar",
    ...createProjectDetails(
      "Spoorthy Vishnu Vihar",
      galleryImages.vishnuVihar,
      "The map list includes a coordinates-style link for Spoorthy Vishnu Vihar without a verified locality name.",
      "copy-left",
    ),
    mapReference: unverifiedCoordinateReference(
      "https://www.google.com/maps/@13.316901,77.1081209,192m/data=!3m1!1e3?authuser=0&entry=ttu&g_ep=EgoyMDI2MTEzMC4wIKXMDSoASAFQAw%3D%3D",
    ),
  },
  {
    slug: "spoorthy-prime-county",
    name: "Spoorthy Prime County",
    ...createProjectDetails(
      "Spoorthy Prime County",
      galleryImages.primeCounty,
      "The supplied coordinates-style link for Spoorthy Prime County is a reference only; the exact location still requires confirmation.",
      "wide-photo",
    ),
    mapReference: unverifiedCoordinateReference(
      "https://www.google.com/maps/@13.3098682,77.1080723,164m/data=!3m1!1e3?authuser=0&entry=ttu&g_ep=EgoyMDI2MTEzMC4wIKXMDSoASAFQAw%3D%3D",
    ),
  },
] as const satisfies readonly ProjectRecord[];

export type ProjectSlug = (typeof PROJECTS)[number]["slug"];

export function getProjectBySlug(slug: string): ProjectRecord | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
