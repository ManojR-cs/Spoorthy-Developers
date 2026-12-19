"use client";

import { CONTACT_CONTENT } from "@/data/siteContent";
import type { ProjectRecord } from "@/data/projects";
import { createWhatsAppHref } from "@/lib/whatsapp";
import { trackWebsiteAction } from "@/lib/analytics";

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
          WhatsApp enquiry
        </a>
      ) : null}
      <div className="project-actions__phones" aria-label="Call Spoorthy Developers">
        {CONTACT_CONTENT.phones.map((phone) => (
          <a key={phone} className="project-action project-action--phone" href={`tel:+91${phone}`} onClick={() => trackWebsiteAction({ event: "phone_click", ...(project ? { projectSlug: project.slug } : {}) })}>
            Call +91 {phone}
          </a>
        ))}
      </div>
    </div>
  );
}
