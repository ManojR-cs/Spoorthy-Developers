"use client";

import type { ProjectRecord } from "@/data/projects";
import { createWhatsAppHref } from "@/lib/whatsapp";
import { trackWebsiteAction } from "@/lib/analytics";
import { BUSINESS_PRIMARY_PHONE_HREF } from "@/lib/contact";

interface ProjectActionsProps {
  project?: ProjectRecord;
  compact?: boolean;
}

export function ProjectActions({ project, compact = false }: ProjectActionsProps) {
  const message = project
    ? project.enquiryMessage
    : "Hello Spoorthy Developers, I would like information about your developments.";
  const whatsappHref = createWhatsAppHref(message);

  return (
    <div className={`project-actions${compact ? " project-actions--compact" : ""}`}>
      {whatsappHref ? (
        <a
          className="project-action project-action--whatsapp"
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            const context = project ? { projectSlug: project.slug } : {};
            trackWebsiteAction({ event: "whatsapp_click", ...context });
            trackWebsiteAction({ event: project ? "project_enquiry_click" : "general_enquiry_click", ...context });
          }}
          aria-label={project ? `Enquire about ${project.name} on WhatsApp` : "Enquire with Spoorthy Developers on WhatsApp"}
        >
          Enquire Now
        </a>
      ) : null}
      {BUSINESS_PRIMARY_PHONE_HREF ? (
        <a
          className="project-action project-action--phone"
          href={BUSINESS_PRIMARY_PHONE_HREF}
          onClick={() => trackWebsiteAction({ event: "phone_click", ...(project ? { projectSlug: project.slug } : {}) })}
        >
          Call Now
        </a>
      ) : null}
    </div>
  );
}
