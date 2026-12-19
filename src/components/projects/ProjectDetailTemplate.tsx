import Link from "next/link";
import { PROJECTS, type ProjectRecord } from "@/data/projects";
import { ProjectActions } from "@/components/projects/ProjectActions";
import { ProjectImage } from "@/components/projects/ProjectImage";
import { ProjectLocation } from "@/components/projects/ProjectLocation";
import { BUSINESS_PRIMARY_PHONE_HREF } from "@/lib/contact";
import { TrackedPhoneLink } from "@/components/ui/TrackedPhoneLink";
import { TrackedActionLink } from "@/components/projects/TrackedActionLink";

export function ProjectDetailTemplate({ project }: { project: ProjectRecord }) {
  const otherProjects = PROJECTS.filter((item) => item.slug !== project.slug).slice(0, 4);

  return (
    <main className="projects-page project-detail-page overflow-x-clip">
      <section className="project-detail container-editorial" aria-labelledby="project-title">
        <nav className="project-breadcrumb" aria-label="Breadcrumb">
          <Link href="/projects">All developments</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{project.name}</span>
        </nav>

        <div className="project-detail__intro">
          <p className="project-eyebrow">Spoorthy Developers · Development</p>
          <h1 id="project-title" className="project-detail__title font-display">{project.name}</h1>
          {BUSINESS_PRIMARY_PHONE_HREF ? (
            <TrackedPhoneLink href={BUSINESS_PRIMARY_PHONE_HREF} className="hero-primary-cta project-detail__call-cta luxury-action">Call Now</TrackedPhoneLink>
          ) : (
            <TrackedActionLink href="/#contact" event="general_enquiry_click" className="hero-primary-cta project-detail__call-cta luxury-action">Contact Us</TrackedActionLink>
          )}
        </div>

        <div className="project-detail__grid">
          <div>
            <ProjectImage
              project={project}
              variant="hero"
              priority
              sizes="(max-width: 1023px) 100vw, 58vw"
            />
          </div>

          <aside className="project-facts" aria-label={`${project.name} information`}>
            <ProjectLocation project={project} />

            <div className="project-facts__section project-facts__contact">
              <p className="project-facts__eyebrow">Project enquiry</p>
              <p className="project-facts__disclaimer">
                Contact Spoorthy Developers for project information. Details not verified for publication are not listed here.
              </p>
              <ProjectActions project={project} compact />
            </div>
          </aside>
        </div>

        {project.images.length > 1 ? (
          <section className="project-image-gallery" aria-labelledby="project-image-gallery-title">
            <div className="project-image-gallery__heading">
              <p className="project-eyebrow">Visual references</p>
              <h2 id="project-image-gallery-title" className="font-display">Illustrative development imagery</h2>
              <p>These locally stored references are illustrative only and do not depict {project.name}.</p>
            </div>
            <div className="project-image-gallery__grid">
              {project.images.slice(1).map((imageId) => (
                <ProjectImage key={imageId} project={project} imageId={imageId} variant="card" />
              ))}
            </div>
          </section>
        ) : null}

        <section className="project-browse-more" aria-labelledby="browse-more-title">
          <div className="project-browse-more__heading">
            <div>
              <p className="project-eyebrow">Project directory</p>
              <h2 id="browse-more-title" className="font-display">Explore other listed developments</h2>
            </div>
            <Link href="/projects" className="project-directory-link">View all 12 developments</Link>
          </div>
          <ul className="project-browse-more__list">
            {otherProjects.map((item) => (
              <li key={item.slug}><Link href={`/projects/${item.slug}`}>{item.name}</Link></li>
            ))}
          </ul>
        </section>
      </section>
    </main>
  );
}
