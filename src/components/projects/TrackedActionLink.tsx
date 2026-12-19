"use client";

import type { ReactNode } from "react";
import { trackWebsiteAction, type WebsiteAnalyticsEvent } from "@/lib/analytics";

export function TrackedActionLink({
  href,
  event,
  className,
  onClick,
  children,
}: {
  href: string;
  event: WebsiteAnalyticsEvent;
  className: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={className}
      onClick={() => {
        trackWebsiteAction({ event });
        onClick?.();
      }}
    >
      {children}
    </a>
  );
}
