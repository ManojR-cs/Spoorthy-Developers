export interface StatItem {
  value: string;
  label: string;
  detail: string;
}

export interface PillarItem {
  title: string;
  description: string;
}

export const BRAND_INFO = {
  name: "Spoorthy Developers",
  positioning: "REAL ESTATE • DEVELOPMENT • INFRASTRUCTURE",
  tagline: "ABLE • DEPENDABLE • TRUSTABLE",
  proprietor: "S. P. Chidanand",
  proprietorRole: "Proprietor – Spoorthy Developers",
  location: "Tumakuru, Karnataka",
  logoPath: "/assets/brand/logo.png",
  proprietorPhotoPath: "/assets/people/SP_Chidanand.jpg",
  heroVisualPath: "/assets/hero-tumakuru-layout.png",
  infrastructureVisualPath: "/assets/hero-tumakuru-layout.png",
  journeyVisualPath: "/assets/journey-development.webp",
  expertiseVisualPath: "/assets/expertise-surveying.webp",
} as const;

export const HERO_CONTENT = {
  eyebrow: BRAND_INFO.positioning,
  headline: "Residential Plotted Layouts & Planned Townships",
  subheadline:
    "Spoorthy Developers is a Tumakuru-based real estate development enterprise shaping residential plotted layouts and thoughtfully planned townships across Karnataka.",
  supportingCopy:
    "Established in the early 1990s under the leadership of Proprietor S. P. Chidanand, focused on strategic land development, essential infrastructure and customer-oriented service.",
  primaryCta: {
    label: "About Spoorthy",
    href: "#about",
  },
  secondaryCta: {
    label: "Enquire Now",
    href: "#contact",
  },
} as const;

export const ABOUT_CONTENT = {
  eyebrow: "About Us",
  heading: "More Than Three Decades of Trust and Development",
  introTitle: "Welcome to Spoorthy Developers",
  introSubtitle: "Where Trust Meets Development.",
  paragraphs: [
    "Spoorthy Developers is a Tumakuru-based real estate development company with a legacy spanning more than three decades. Since the early 1990s, we have been committed to developing residential plotted layouts and thoughtfully planned townships.",
    "What began as a vision to develop quality residential land has evolved into an established real estate development enterprise with a portfolio of residential layouts and township projects.",
    "Under the leadership of Proprietor S. P. Chidanand, the company continues to focus on planned development, infrastructure creation and long-term value.",
  ],
  stats: [
    {
      value: "35+",
      label: "Years of Experience",
      detail: "In the real estate development sector",
    },
    {
      value: "90+",
      label: "Projects Developed",
      detail: "A diverse portfolio of residential developments",
    },
    {
      value: "650+",
      label: "Acres Developed",
      detail: "Land developed across multiple locations",
    },
    {
      value: "8,000+",
      label: "Customers",
      detail: "Relationships built on long-standing confidence",
    },
  ] satisfies StatItem[],
  vision:
    "To become a trusted name in real estate development by creating well-planned, sustainable and future-ready residential communities.",
  mission:
    "To transform land into valuable residential destinations through responsible planning, quality infrastructure and transparent customer relationships.",
  coreValues: [
    "Trust & Transparency",
    "Quality & Commitment",
    "Customer Satisfaction",
    "Responsible Development",
    "Long-Term Value Creation",
  ],
} as const;

export const JOURNEY_CONTENT = {
  eyebrow: "Our Journey",
  heading: "From a Vision to a Legacy of Development",
  subheading: "A Vision Built on Trust. A Journey Driven by Development.",
  narrative: [
    "Proprietor S. P. Chidanand's journey in the real estate sector began in the early 1990s, drawing inspiration and valuable guidance from his father.",
    "What started as an entrepreneurial journey in agricultural land and residential plot development gradually evolved into a broader vision of organised residential development and infrastructure creation.",
    "Over the years, his commitment to the industry has contributed to the growth of Spoorthy Developers, building its portfolio across multiple locations and establishing a trusted presence in the Tumakuru region.",
  ],
  principles: [
    {
      title: "Trust",
      description:
        "Building lasting relationships through transparency, responsibility and commitment to customers.",
    },
    {
      title: "Quality",
      description:
        "Giving importance to systematic planning, infrastructure development and organised residential environments.",
    },
    {
      title: "Value",
      description:
        "Creating meaningful opportunities through responsible land development and long-term value-oriented projects.",
    },
  ] satisfies PillarItem[],
  closingQuote:
    "Real estate development is not merely about developing land; it is about creating opportunities, building communities and establishing trust that lasts for generations.",
} as const;

export const EXPERTISE_CONTENT = {
  eyebrow: "Our Expertise",
  heading: "Shaping Residential Land & Township Infrastructure",
  intro:
    "Our approach combines strategic land development, infrastructure planning and customer-focused service across Karnataka.",
  pillars: [
    {
      title: "Real Estate Development",
      description:
        "Identification and development of residential land with a focus on location, planning and future growth.",
    },
    {
      title: "Township Development",
      description:
        "Creating thoughtfully planned residential townships with organised layouts and community-oriented infrastructure.",
    },
    {
      title: "Infrastructure Development",
      description:
        "Developing essential infrastructure to support organised and comfortable residential environments.",
    },
    {
      title: "Land Development",
      description:
        "Transforming land into planned residential destinations through systematic development and infrastructure execution.",
    },
  ] satisfies PillarItem[],
} as const;

export const INFRASTRUCTURE_CONTENT = {
  eyebrow: "Infrastructure & Amenities",
  heading: "Built With Planning. Developed With Purpose.",
  intro:
    "Our residential developments focus on essential infrastructure and organised community planning.",
  features: [
    "40 Feet Main Roads",
    "Asphalted Internal Roads",
    "Underground Electricity Cabling",
    "Underground Water Supply",
    "Stormwater Drainage",
    "Underground Sewerage Network",
    "Sewage Treatment Infrastructure",
    "Rainwater Harvesting",
    "Parks and Green Spaces",
    "Overhead Water Tanks",
    "Natural Gas Pipeline Provision (where applicable)",
  ],
  disclaimer: "Individual facilities and specifications vary by project.",
} as const;

export const WHY_CHOOSE_CONTENT = {
  eyebrow: "Why Choose Spoorthy Developers",
  heading: "A Legacy Built on Trust",
  pillars: [
    {
      title: "Over Three Decades of Experience",
      description:
        "Established in the early 1990s with a sustained presence in Karnataka residential land development.",
    },
    {
      title: "Organised Plotted Communities",
      description:
        "Dedicated exclusively to residential plotted layouts and thoughtfully planned townships.",
    },
    {
      title: "Infrastructure-Focused Development",
      description:
        "Emphasis on wide roads, underground utilities, water systems, parks and systematic execution.",
    },
    {
      title: "Customer-Centric Approach",
      description:
        "Commitment to transparency, reliable service and lasting relationships with families and plot buyers.",
    },
  ] satisfies PillarItem[],
} as const;

export const GALLERY_CONTENT = {
  eyebrow: "Gallery",
  heading: "Our Developments in Pictures",
  intro:
    "Official site photography and aerial documentation will be published here once project media is verified and supplied.",
  categories: [
    "Project Entrance Arches",
    "Aerial Drone Photography",
    "Internal Roads",
    "Infrastructure Development",
    "Parks & Landscaped Spaces",
    "Project Progress",
    "Completed Developments",
    "Company Events & Milestones",
  ],
} as const;

export const NEWS_CONTENT = {
  eyebrow: "News & Updates",
  heading: "Announcements & Regulatory Updates",
  intro:
    "Official announcements, project launch notices and regulatory updates will appear here as they are published by Spoorthy Developers.",
  topics: [
    "New Project Launches",
    "Project Development Updates",
    "RERA & Regulatory Updates",
    "Company Announcements",
    "Events & Exhibitions",
    "Customer Announcements",
  ],
} as const;

export const CONTACT_CONTENT = {
  eyebrow: "Contact Us",
  heading: "Let’s Build Your Future Together.",
  intro:
    "Looking for a residential plot or interested in learning more about our projects? Connect with our team for project information and assistance.",
  addressLines: [
    "2nd Cross, C.B. Extension,",
    "Behind Chennanjappa Hostel, Upparahalli,",
    "Tumakuru – 572102, Karnataka.",
  ],
  email: "spoorthydevelopers@gmail.com",
  phones: ["9980336867", "9845261558", "9036123452"],
} as const;
