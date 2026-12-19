import type { Metadata } from "next";
import { ProjectCatalog } from "@/components/projects/ProjectCatalog";
import { ProjectActions } from "@/components/projects/ProjectActions";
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
      <section className="projects-listing container-editorial" aria-labelledby="projects-title">
        <div className="projects-listing__intro" data-reveal="up">
          <p className="project-eyebrow">Spoorthy Developers · Project directory</p>
          <h1 id="projects-title" className="projects-listing__title font-display">Developments</h1>
          <p className="projects-listing__lead">
            Explore the twelve development names and supplied map references. Map references have not been verified as project locations or boundaries.
          </p>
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
