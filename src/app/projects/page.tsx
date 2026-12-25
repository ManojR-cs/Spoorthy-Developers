import type { Metadata } from "next";
import { ProjectCatalog } from "@/components/projects/ProjectCatalog";
import { ProjectActions } from "@/components/projects/ProjectActions";
import { PortfolioHero } from "@/components/projects/PortfolioHero";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Developments | Spoorthy Developers",
  description: "Browse the developments listed by Spoorthy Developers and open each supplied map reference.",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "Spoorthy Developers",
    title: "Developments | Spoorthy Developers",
    description: "Browse the developments listed by Spoorthy Developers and open each supplied map reference.",
  },
  twitter: {
    card: "summary",
    title: "Developments | Spoorthy Developers",
    description: "Browse the developments listed by Spoorthy Developers and open each supplied map reference.",
  },
  ...(process.env.NEXT_PUBLIC_SITE_URL
    ? { alternates: { canonical: "/projects" } }
    : {}),
};

export default function ProjectsPage() {
  return (
    <main className="projects-page overflow-x-clip">
      <PortfolioHero
        className="portfolio-hero--listing"
        titleId="projects-title"
        eyebrow="Spoorthy Developers · Development portfolio"
        title="Our Developments"
        description="Explore the residential plotted layouts and planned townships presented in the Spoorthy Developers portfolio."
        actions={<a className="hero-secondary-cta" href="#development-collection">Explore Projects</a>}
      />
      <section className="projects-listing container-editorial" aria-label="Development portfolio">
        <div id="development-collection" className="projects-listing__collection-heading" data-reveal="up">
          <div>
            <p className="project-eyebrow">The collection</p>
            <h2 className="font-display">Find a development</h2>
          </div>
          <p>Search the directory by its recorded project name, or browse the supplied map-reference type.</p>
        </div>
        <ProjectCatalog projects={PROJECTS} />
        <div className="projects-general-enquiry">
          <div>
            <p className="project-eyebrow">Need project information?</p>
            <h2 className="font-display">Speak with the Spoorthy Developers team</h2>
          </div>
          <ProjectActions />
        </div>
      </section>
    </main>
  );
}
