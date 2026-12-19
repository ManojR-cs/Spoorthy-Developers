"use client";

import type { ReactNode } from "react";
import { trackWebsiteAction, type WebsiteAnalyticsEvent } from "@/lib/analytics";

export function TrackedExternalLink({
  href,
  event,
  projectSlug,
  className,
  children,
}: {
  href: string;
  event: WebsiteAnalyticsEvent;
  projectSlug?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWebsiteAction({ event, ...(projectSlug ? { projectSlug } : {}) })}
    >
      {children}
    </a>
  );
}
