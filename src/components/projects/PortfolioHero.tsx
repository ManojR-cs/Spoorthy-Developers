import Image from "next/image";
import type { ReactNode } from "react";
import { BRAND_INFO } from "@/data/siteContent";

interface PortfolioHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  actions: ReactNode;
  titleId: string;
  className?: string;
}

/** Shared page hero using the same image, overlay and content rhythm as the homepage. */
export function PortfolioHero({
  eyebrow,
  title,
  description,
  actions,
  titleId,
  className = "",
}: PortfolioHeroProps) {
  return (
    <>
      <section className={`hero-section portfolio-hero ${className}`} aria-labelledby={titleId}>
        <div className="hero-atmosphere" aria-hidden="true">
          <Image
            src={BRAND_INFO.heroVisualPath}
            alt=""
            fill
            priority
            sizes="100vw"
            className="hero-atmosphere__image"
          />
          <div className="hero-atmosphere__field" />
        </div>

        <div className="container-editorial hero-shell portfolio-hero__shell">
          <div className="hero-copy portfolio-hero__copy">
            <p className="hero-eyebrow">
              <span className="hero-eyebrow__rule" aria-hidden="true" />
              {eyebrow}
            </p>
            <h1 id={titleId} className="hero-headline portfolio-hero__headline font-display">{title}</h1>
            <p className="hero-subheadline">{description}</p>
            <div className="hero-actions portfolio-hero__actions">{actions}</div>
          </div>
        </div>
      </section>
    </>
  );
}
