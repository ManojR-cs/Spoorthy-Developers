"use client";

import { usePathname } from "next/navigation";
import { getProjectBySlug } from "@/data/projects";
import { trackWebsiteAction } from "@/lib/analytics";
import { BUSINESS_PRIMARY_PHONE_HREF } from "@/lib/contact";
import { createWhatsAppHref } from "@/lib/whatsapp";

const GENERAL_ENQUIRY_MESSAGE =
  "Hello Spoorthy Developers, I would like information about your developments.";

export function FloatingWhatsApp() {
  const pathname = usePathname();
  const projectSlug = pathname.match(/^\/projects\/([^/]+)\/?$/)?.[1];
  const project = projectSlug ? getProjectBySlug(projectSlug) : undefined;
  const whatsappHref = createWhatsAppHref(project?.enquiryMessage ?? GENERAL_ENQUIRY_MESSAGE);
  const phoneHref = BUSINESS_PRIMARY_PHONE_HREF ?? "/#contact";

  if (!whatsappHref && !phoneHref) return null;

  return (
    <div className="floating-contact-actions" role="group" aria-label="Contact Spoorthy Developers">
      {whatsappHref ? (
        <a
          href={whatsappHref}
          className="floating-whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            const context = project ? { projectSlug: project.slug } : {};
            trackWebsiteAction({ event: "whatsapp_click", ...context });
            trackWebsiteAction({ event: project ? "project_enquiry_click" : "general_enquiry_click", ...context });
          }}
          aria-label={project ? `Chat with us about ${project.name} on WhatsApp` : "Chat with us on WhatsApp"}
          title={project ? `WhatsApp about ${project.name}` : "Chat with us on WhatsApp"}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M20.52 3.48A11.8 11.8 0 0 0 12.12 0C5.58 0 .26 5.31.25 11.86c0 2.09.55 4.13 1.59 5.93L.15 24l6.37-1.67a11.9 11.9 0 0 0 5.6 1.42h.01c6.54 0 11.86-5.32 11.87-11.87a11.8 11.8 0 0 0-3.48-8.4ZM12.13 21.7h-.01a9.88 9.88 0 0 1-5.03-1.37l-.36-.21-3.78.99 1.01-3.68-.23-.38a9.86 9.86 0 0 1-1.51-5.19c0-5.45 4.44-9.89 9.9-9.89a9.83 9.83 0 0 1 7 2.9 9.82 9.82 0 0 1 2.89 7c0 5.46-4.44 9.9-9.88 9.9Zm5.43-7.41c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.23-.65.08-.3-.15-1.26-.46-2.4-1.47-.89-.8-1.49-1.78-1.66-2.08-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.38-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.3 1.27.49 1.7.63.72.23 1.38.2 1.9.12.58-.08 1.77-.72 2.02-1.42.25-.7.18-1.3.1-1.42-.08-.13-.2-.2-.48-.35Z" />
          </svg>
          <span>WhatsApp</span>
        </a>
      ) : null}

      {phoneHref ? (
        <a
          href={phoneHref}
          className="floating-phone"
          onClick={() => trackWebsiteAction({ event: BUSINESS_PRIMARY_PHONE_HREF ? "phone_click" : "general_enquiry_click", ...(project ? { projectSlug: project.slug } : {}) })}
          aria-label={BUSINESS_PRIMARY_PHONE_HREF ? "Call Spoorthy Developers" : "View Spoorthy Developers phone numbers"}
          title={BUSINESS_PRIMARY_PHONE_HREF ? "Call Spoorthy Developers" : "View phone numbers"}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
            <path d="M7.1 3.5 9 3c.6-.2 1.2.1 1.4.7l1 2.8c.2.5 0 1-.4 1.3l-1.4 1.1a14 14 0 0 0 5.5 5.5l1.1-1.4c.3-.4.8-.6 1.3-.4l2.8 1c.6.2.9.8.7 1.4l-.5 1.9c-.2.7-.8 1.1-1.5 1.1C10.5 18 6 13.5 5.5 5c0-.7.4-1.3 1.1-1.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>{BUSINESS_PRIMARY_PHONE_HREF ? "Call" : "Contact"}</span>
        </a>
      ) : null}
    </div>
  );
}
