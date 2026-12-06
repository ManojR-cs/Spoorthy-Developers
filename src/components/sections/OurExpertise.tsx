import { SectionHeading } from "@/components/ui/SectionHeading";
import { EXPERTISE_CONTENT } from "@/data/siteContent";
import { SECTION_IDS } from "@/lib/constants";

export function OurExpertise() {
  return (
    <section
      id={SECTION_IDS.expertise}
      className="scroll-mt-24 bg-white py-16 text-ink-900 sm:py-20 lg:py-20"
    >
      <div className="container-editorial">
        <SectionHeading
          eyebrow={EXPERTISE_CONTENT.eyebrow}
          title={EXPERTISE_CONTENT.heading}
          intro={EXPERTISE_CONTENT.intro}
          theme="light"
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERTISE_CONTENT.pillars.map((pillar, index) => (
            <article
              key={pillar.title}
              data-reveal="auto"
              data-reveal-delay={String((index % 4) + 1)}
              className="luxury-card flex flex-col justify-between rounded-2xl border border-ivory-200 bg-ivory-50/70 p-6 sm:p-7"
            >
              <div>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold-400/50 bg-navy-900 font-mono text-xs font-semibold text-gold-300">
                  0{index + 1}
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-navy-900">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-600 sm:text-base">
                  {pillar.description}
                </p>
              </div>
              <div className="mt-6 h-px w-12 bg-gold-400/60" aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
