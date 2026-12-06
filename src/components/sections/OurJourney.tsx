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
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6" data-reveal="left">
            <SectionHeading
              eyebrow={JOURNEY_CONTENT.eyebrow}
              title={JOURNEY_CONTENT.heading}
              intro={JOURNEY_CONTENT.subheading}
              theme="dark"
            />
            <div data-reveal="up" className="mt-6 space-y-4 text-base leading-relaxed text-ivory-200/80">
              {JOURNEY_CONTENT.narrative.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="space-y-4">
              {JOURNEY_CONTENT.principles.map((principle, index) => (
                <div
                  key={principle.title}
                  data-reveal="auto"
                  data-reveal-delay={String((index % 4) + 1)}
                  className="luxury-card luxury-card-dark rounded-2xl border border-gold-400/20 bg-navy-950/60 p-6"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-gold-300">
                      0{index + 1}
                    </span>
                    <h3 className="font-display text-xl font-semibold text-ivory-50">
                      {principle.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-ivory-200/80 sm:text-base">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>

            <blockquote data-reveal="auto" data-reveal-delay="1" className="luxury-card luxury-card-dark mt-6 rounded-2xl border border-gold-400/30 bg-navy-800/40 p-6">
              <p className="font-display text-lg italic leading-relaxed text-ivory-100">
                &ldquo;{JOURNEY_CONTENT.closingQuote}&rdquo;
              </p>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
