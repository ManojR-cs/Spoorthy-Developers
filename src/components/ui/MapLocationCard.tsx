import type { WebsiteAnalyticsEvent } from "@/lib/analytics";
import { TrackedExternalLink } from "@/components/projects/TrackedExternalLink";

export interface MapLocationAction {
  href: string;
  label: string;
  event: WebsiteAnalyticsEvent;
  projectSlug?: string;
}

export function MapLocationCard({
  eyebrow,
  title,
  description,
  actions,
  embedUrl,
  embedTitle,
}: {
  eyebrow: string;
  title: string;
  description: string;
  actions: readonly MapLocationAction[];
  embedUrl?: string | null;
  embedTitle?: string;
}) {
  return (
    <div className="maps-location-card">
      <div className="maps-location-card__mark" aria-hidden="true">
        <svg viewBox="0 0 32 32" fill="none">
          <path d="M26 13.2c0 7.2-10 16-10 16S6 20.4 6 13.2a10 10 0 1 1 20 0Z" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="16" cy="13" r="3.5" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </div>
      <p className="maps-location-card__eyebrow">{eyebrow}</p>
      <h3 className="maps-location-card__title font-display">{title}</h3>
      <p className="maps-location-card__description">{description}</p>

      {embedUrl ? (
        <div className="maps-location-card__embed">
          <iframe
            src={embedUrl}
            title={embedTitle ?? title}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      ) : (
        <div className="maps-location-card__fallback" aria-hidden="true">
          <span>Google Maps</span>
          <span>Open the supplied reference externally</span>
        </div>
      )}

      <div className="maps-location-card__actions">
        {actions.map((action, index) => (
          <TrackedExternalLink
            key={`${action.label}-${index}`}
            className={`maps-location-card__action${index === 0 ? " maps-location-card__action--primary" : ""}`}
            href={action.href}
            event={action.event}
            projectSlug={action.projectSlug}
          >
            {action.label}
          </TrackedExternalLink>
        ))}
      </div>
    </div>
  );
}
