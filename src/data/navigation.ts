import { SECTION_IDS } from "@/lib/constants";

export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: `#${SECTION_IDS.hero}`, sectionId: SECTION_IDS.hero },
  { label: "About Us", href: `#${SECTION_IDS.about}`, sectionId: SECTION_IDS.about },
  { label: "Our Expertise", href: `#${SECTION_IDS.expertise}`, sectionId: SECTION_IDS.expertise },
  { label: "Infrastructure", href: `#${SECTION_IDS.infrastructure}`, sectionId: SECTION_IDS.infrastructure },
  { label: "Contact Us", href: `#${SECTION_IDS.contact}`, sectionId: SECTION_IDS.contact },
];

export const MORE_NAV_ITEMS: NavItem[] = [
  { label: "Our Journey", href: `#${SECTION_IDS.journey}`, sectionId: SECTION_IDS.journey },
  { label: "Why Choose Spoorthy", href: `#${SECTION_IDS.whyChoose}`, sectionId: SECTION_IDS.whyChoose },
  { label: "Gallery", href: `#${SECTION_IDS.gallery}`, sectionId: SECTION_IDS.gallery },
  { label: "News & Updates", href: `#${SECTION_IDS.news}`, sectionId: SECTION_IDS.news },
];

export const ALL_NAV_ITEMS: NavItem[] = [...PRIMARY_NAV_ITEMS, ...MORE_NAV_ITEMS];
