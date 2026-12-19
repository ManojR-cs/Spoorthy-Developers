export type WebsiteAnalyticsEvent =
  | "whatsapp_click"
  | "phone_click"
  | "google_maps_reference_click"
  | "google_maps_directions_click"
  | "general_enquiry_click"
  | "project_enquiry_click";

export interface WebsiteAnalyticsPayload {
  event: WebsiteAnalyticsEvent;
  projectSlug?: string;
}

declare global {
  interface Window {
    /** Installed only by a future client-approved analytics integration. */
    spoorthyAnalytics?: { track: (payload: WebsiteAnalyticsPayload) => void };
  }
}

/** Safe no-op until the client selects and configures an analytics provider. */
export function trackWebsiteAction(payload: WebsiteAnalyticsPayload): void {
  if (typeof window === "undefined") return;
  window.spoorthyAnalytics?.track(payload);
}
