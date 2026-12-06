import Image from "next/image";
import { ALL_NAV_ITEMS } from "@/data/navigation";
import { BRAND_INFO, CONTACT_CONTENT } from "@/data/siteContent";

export function Footer() {
  return (
    <footer className="border-t border-gold-400/20 bg-navy-950 text-ivory-200">
      <div className="container-editorial py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal="left">
            <div className="inline-flex items-center gap-2 rounded-lg bg-ivory-50 px-3 py-2 shadow-sm">
              <Image
                src={BRAND_INFO.logoPath}
                alt="Spoorthy Developers Tumakuru"
                width={175}
                height={40}
                className="h-8 w-auto"
              />
            </div>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.22em] text-gold-300">
              {BRAND_INFO.positioning}
            </p>
            <p className="mt-2 font-display text-lg text-ivory-50">
              {BRAND_INFO.tagline}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory-200/75">
              Developing residential plotted layouts and thoughtfully planned townships in Tumakuru and surrounding Karnataka since the early 1990s.
            </p>
          </div>

          <div className="lg:col-span-3" data-reveal="up" data-reveal-delay="2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-300">
              Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm sm:grid-cols-1">
              {ALL_NAV_ITEMS.map((item) => (
                <li key={item.sectionId}>
                  <a
                    href={item.href}
                    className="text-ivory-200/80 transition hover:text-gold-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4" data-reveal="right" data-reveal-delay="3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-300">
              Office &amp; Contact
            </h3>
            <address className="mt-4 space-y-3 text-sm not-italic leading-relaxed text-ivory-200/80">
              <p>
                {CONTACT_CONTENT.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
              <p>
                <span className="block text-xs uppercase tracking-wider text-ivory-200/55">
                  Email
                </span>
                <a
                  href={`mailto:${CONTACT_CONTENT.email}`}
                  className="text-ivory-50 underline decoration-gold-400/40 underline-offset-4 transition hover:text-gold-300"
                >
                  {CONTACT_CONTENT.email}
                </a>
              </p>
              <div>
                <span className="block text-xs uppercase tracking-wider text-ivory-200/55">
                  Phone
                </span>
                <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                  {CONTACT_CONTENT.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:+91${phone}`}
                      className="text-ivory-50 transition hover:text-gold-300"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
            </address>
          </div>
        </div>

        <div className="gold-hairline mt-12 mb-6" />

        <div className="flex flex-col gap-2 text-xs text-ivory-200/60 sm:flex-row sm:items-center sm:justify-between">
          <p>Spoorthy Developers — {BRAND_INFO.location}</p>
          <p>Residential Plotted Layouts &amp; Townships</p>
        </div>
      </div>
    </footer>
  );
}
