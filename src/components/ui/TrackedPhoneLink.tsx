"use client";

import type { ReactNode } from "react";
import { trackWebsiteAction } from "@/lib/analytics";

export function TrackedPhoneLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={className}
      onClick={() => trackWebsiteAction({ event: "phone_click" })}
    >
      {children}
    </a>
  );
}
