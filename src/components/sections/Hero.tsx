import { HeroMotion } from "@/components/hero/HeroMotion";
import Image from "next/image";
import { BRAND_INFO, HERO_CONTENT } from "@/data/siteContent";
import { SECTION_IDS } from "@/lib/constants";

export function Hero() {
  return (
    <section
      id={SECTION_IDS.hero}
      className="hero-section relative min-h-[100svh] overflow-hidden bg-navy-950"
    >
      <HeroMotion>
        <div className="hero-atmosphere" aria-hidden="true">
          <Image
            src={BRAND_INFO.heroVisualPath}
            alt="Aerial view of a gated residential plotted township near Tumakuru, Karnataka"
            fill
            priority
            sizes="100vw"
            className="hero-atmosphere__image"
          />
          <div className="hero-atmosphere__field" data-hero-reveal="visual" />
        </div>

        <div className="container-editorial hero-shell">
          <div className="hero-copy">
            <p className="hero-eyebrow" data-hero-reveal="eyebrow">
              <span className="hero-eyebrow__rule" aria-hidden="true" />
              {HERO_CONTENT.eyebrow}
            </p>

            <h1 className="hero-headline" data-hero-reveal="headline">
              Residential Plotted Layouts &amp;{" "}
              <span className="hero-headline__accent">Planned Townships</span>
            </h1>

            <p className="hero-subheadline" data-hero-reveal="description">
              {HERO_CONTENT.subheadline}
            </p>
            <p className="hero-supporting-copy" data-hero-reveal="description">
              {HERO_CONTENT.supportingCopy}
            </p>

            <div className="hero-actions" data-hero-reveal="actions">
              <a href={HERO_CONTENT.primaryCta.href} className="hero-primary-cta luxury-action">
                <span>{HERO_CONTENT.primaryCta.label}</span>
                <span className="hero-cta-arrow" aria-hidden="true">↗</span>
              </a>
              <a href={HERO_CONTENT.secondaryCta.href} className="hero-secondary-cta luxury-action">
                {HERO_CONTENT.secondaryCta.label}
              </a>
            </div>
          </div>

          <div className="hero-footer" data-hero-reveal="footer">
            <p className="hero-tagline">{BRAND_INFO.tagline}</p>
            <p className="hero-location">{BRAND_INFO.location}</p>
          </div>
        </div>
      </HeroMotion>
    </section>
  );
}
