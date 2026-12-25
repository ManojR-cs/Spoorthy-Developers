import Link from "next/link";
import { PROJECTS, type ProjectRecord } from "@/data/projects";
import { ProjectActions } from "@/components/projects/ProjectActions";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { ProjectLocation } from "@/components/projects/ProjectLocation";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { PortfolioHero } from "@/components/projects/PortfolioHero";

export function ProjectDetailTemplate({ project }: { project: ProjectRecord }) {
  const otherProjects = PROJECTS.filter((item) => item.slug !== project.slug).slice(0, 3);
  const projectIndex = PROJECTS.findIndex((item) => item.slug === project.slug);
  const galleryDirection = projectIndex % 2 === 0 ? "left" : "right";
  const hasVerifiedDetails = Boolean(
    project.overview || project.locality || project.verifiedFeatures?.length ||
    project.plotInformation || project.pricing || project.availability,
  );

  return (
    <main className="projects-page project-detail-page overflow-x-clip">
      <PortfolioHero
        className="portfolio-hero--project"
        titleId="project-title"
        eyebrow="Spoorthy Developers · Development"
        title={project.name}
        description="Explore this development listed by Spoorthy Developers. Contact our team for confirmed project information."
        actions={
          <>
            <ProjectActions project={project} />
            <a className="hero-secondary-cta" href="#project-gallery">Explore Gallery</a>
          </>
        }
      />

      <section className="project-detail container-editorial" aria-label={`${project.name} information`}>
        <nav className="project-breadcrumb" aria-label="Breadcrumb">
          <Link href="/projects">All developments</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{project.name}</span>
        </nav>

        <ProjectGallery project={project} direction={galleryDirection} />

        {hasVerifiedDetails ? (
          <section className="project-overview" aria-labelledby="project-overview-title">
            <div className="project-overview__heading">
              <p className="project-eyebrow">Project information</p>
              <h2 id="project-overview-title" className="font-display">{project.name}</h2>
            </div>
            <div className="project-overview__content">
              {project.locality ? <p>Verified locality: {project.locality.value}</p> : null}
              {project.overview ? <p>{project.overview}</p> : null}
              {project.verifiedFeatures?.length ? (
                <ul>
                  {project.verifiedFeatures.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
              ) : null}
              {project.plotInformation ? <p>{project.plotInformation}</p> : null}
              {project.pricing ? <p>{project.pricing}</p> : null}
              {project.availability ? <p>{project.availability}</p> : null}
            </div>
          </section>
        ) : null}

        <section className="project-location-section" aria-labelledby="project-location-title">
          <div className="project-location-section__intro">
            <p className="project-eyebrow">Location reference</p>
            <h2 id="project-location-title" className="font-display">Explore the map reference</h2>
            <p>Explore the map reference supplied for this development.</p>
          </div>
          <ProjectLocation project={project} />
        </section>

        <section className="project-related" aria-labelledby="project-related-title">
          <div className="project-related__heading">
            <div>
              <p className="project-eyebrow">Project directory</p>
              <h2 id="project-related-title" className="font-display">Explore More Developments</h2>
              <p>Browse other developments listed by Spoorthy Developers.</p>
            </div>
            <Link href="/projects" className="project-directory-link">View all developments</Link>
          </div>
          <div className="project-related__grid">
            {otherProjects.map((item, index) => <ProjectCard key={item.slug} project={item} index={index} reveal={false} />)}
          </div>
        </section>

        <section className="project-enquiry" aria-labelledby="project-enquiry-title">
          <div>
            <p className="project-eyebrow">Speak with our team</p>
            <h2 id="project-enquiry-title" className="font-display">Enquire about {project.name}</h2>
            <p>Contact Spoorthy Developers for verified information about this development.</p>
          </div>
          <ProjectActions project={project} />
        </section>
      </section>
    </main>
  );
}
