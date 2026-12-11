import { SectionHeading } from "@/components/ui/SectionHeading";
import { JOURNEY_CONTENT } from "@/data/siteContent";
import { SECTION_IDS } from "@/lib/constants";

export function OurJourney() {
  return (
    <section
      id={SECTION_IDS.journey}
      className="scroll-mt-24 border-t border-gold-400/15 bg-navy-900 py-16 text-ivory-50 sm:py-20 lg:py-20"
    >
      <div className="container-editorial">
        <SectionHeading
          eyebrow={JOURNEY_CONTENT.eyebrow}
          title={JOURNEY_CONTENT.heading}
          intro={JOURNEY_CONTENT.subheading}
          theme="dark"
        />

        <div data-reveal="up" className="mt-7 max-w-4xl space-y-4 text-base leading-relaxed text-ivory-200/80">
          {JOURNEY_CONTENT.narrative.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="journey-timeline mt-12 lg:mt-16">
          <ol className="journey-timeline__list">
            {JOURNEY_CONTENT.principles.map((principle, index) => (
              <li
                key={principle.title}
                className="journey-timeline__item"
              >
                <span className="journey-timeline__marker" aria-hidden="true" />
                <div
                  className="journey-timeline__copy"
                  data-reveal={index % 2 === 0 ? "left" : "right"}
                  data-reveal-delay={String(index + 1)}
                >
                  <p className="journey-timeline__number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-gold-300">
                    Guiding principle
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-ivory-50 sm:text-3xl">
                    {principle.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-ivory-200/80 sm:text-base">
                    {principle.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <blockquote data-reveal="up" className="journey-closing-quote mx-auto mt-12 max-w-4xl text-center lg:mt-16">
          <p className="font-display text-xl italic leading-relaxed text-ivory-100 sm:text-2xl lg:text-3xl">
            <span className="editorial-quote-mark" aria-hidden="true">“</span>
            {JOURNEY_CONTENT.closingQuote}
            <span className="editorial-quote-mark" aria-hidden="true">”</span>
          </p>
        </blockquote>
      </div>
    </section>
  );
}
