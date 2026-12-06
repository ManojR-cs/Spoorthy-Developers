import { SectionHeading } from "@/components/ui/SectionHeading";
import { WHY_CHOOSE_CONTENT } from "@/data/siteContent";
import { SECTION_IDS } from "@/lib/constants";

export function WhyChoose() {
  return (
    <section
      id={SECTION_IDS.whyChoose}
      className="scroll-mt-24 bg-ivory-100 py-16 text-ink-900 sm:py-20 lg:py-20"
    >
      <div className="container-editorial">
        <SectionHeading
          eyebrow={WHY_CHOOSE_CONTENT.eyebrow}
          title={WHY_CHOOSE_CONTENT.heading}
          theme="light"
          align="center"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {WHY_CHOOSE_CONTENT.pillars.map((pillar, index) => (
              <div
              key={pillar.title}
                data-reveal="auto"
                data-reveal-delay={String((index % 4) + 1)}
                className="luxury-card rounded-2xl border border-ivory-200 bg-white p-7 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-gold-500" aria-hidden="true" />
                <h3 className="font-display text-xl font-semibold text-navy-900">
                  {pillar.title}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-600 sm:text-base">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
