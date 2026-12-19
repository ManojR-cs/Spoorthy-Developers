import Image from "next/image";
import { ALL_NAV_ITEMS } from "@/data/navigation";
import { BRAND_INFO, CONTACT_CONTENT } from "@/data/siteContent";
import { TrackedExternalLink } from "@/components/projects/TrackedExternalLink";
import { TrackedPhoneLink } from "@/components/ui/TrackedPhoneLink";
import { getOfficeDirectionsUrl } from "@/lib/googleMaps";

export function Footer() {
  return (
    <footer className="footer-editorial border-t border-gold-400/20 bg-navy-950 text-ivory-200">
      <div className="container-editorial py-12 sm:py-14 lg:py-16">
        <div className="footer-editorial-grid grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="footer-editorial-brand lg:col-span-4" data-reveal="left">
            <div className="footer-brand-signature flex items-center gap-3">
              <Image
                src="/assets/brand/logo-mark.png"
                alt="Spoorthy Developers circular S emblem"
                width={56}
                height={56}
                className="h-12 w-12 shrink-0 sm:h-14 sm:w-14"
              />
              <div className="min-w-0">
                <p className="footer-brand-name font-display">Spoorthy</p>
                <p className="footer-brand-descriptor">D E V E L O P E R S</p>
              </div>
            </div>
            <p className="footer-brand-tagline mt-5">ABLE · DEPENDABLE · TRUSTABLE</p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory-200/75">
              Developing residential plotted layouts and thoughtfully planned townships in Tumakuru and surrounding Karnataka since the early 1990s.
            </p>
          </div>

          <div className="footer-editorial-column lg:col-span-2" data-reveal="up" data-reveal-delay="2">
            <h3 className="footer-column-heading">Explore</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm sm:grid-cols-1">
              {ALL_NAV_ITEMS.map((item) => (
                <li key={item.sectionId}>
                  <a href={item.href.startsWith("#") ? `/${item.href}` : item.href} className="footer-editorial-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-editorial-column lg:col-span-2" data-reveal="up" data-reveal-delay="3">
            <h3 className="footer-column-heading">Visit Us</h3>
            <address className="mt-4 space-y-3 text-sm not-italic leading-relaxed text-ivory-200/80">
              <p>
                {CONTACT_CONTENT.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
              <TrackedExternalLink
                href={getOfficeDirectionsUrl()}
                event="google_maps_directions_click"
                className="footer-editorial-link footer-office-map-link inline-flex min-h-11 items-center gap-2 text-sm underline underline-offset-4"
              >
                View Office Location
              </TrackedExternalLink>
            </address>
          </div>

          <div className="footer-editorial-column lg:col-span-4" data-reveal="right" data-reveal-delay="3">
            <h3 className="footer-column-heading">Get in Touch</h3>
            <address className="mt-4 space-y-3 text-sm not-italic leading-relaxed text-ivory-200/80">
              <p>
                <a href={`mailto:${CONTACT_CONTENT.email}`} className="footer-editorial-link break-words">
                  {CONTACT_CONTENT.email}
                </a>
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {CONTACT_CONTENT.phones.map((phone) => (
                  <TrackedPhoneLink key={phone} href={`tel:+91${phone}`} className="footer-editorial-link whitespace-nowrap">
                    {phone}
                  </TrackedPhoneLink>
                ))}
              </div>
            </address>
          </div>
        </div>

        <div className="footer-editorial-divider mt-10 mb-5 sm:mt-12" />
        <div className="flex flex-col gap-2 text-xs text-ivory-200/60 sm:flex-row sm:items-center sm:justify-between">
          <p>Spoorthy Developers — {BRAND_INFO.location}</p>
          <p className="footer-closing-line">Residential Plotted Layouts &amp; Townships</p>
        </div>
      </div>
    </footer>
  );
}
