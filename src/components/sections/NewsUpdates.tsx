import { SectionHeading } from "@/components/ui/SectionHeading";
import { NEWS_CONTENT } from "@/data/siteContent";
import { SECTION_IDS } from "@/lib/constants";

export function NewsUpdates() {
  return (
    <section
      id={SECTION_IDS.news}
      className="scroll-mt-24 bg-white py-16 text-ink-900 sm:py-20 lg:py-20"
    >
      <div className="container-editorial">
        <SectionHeading
          eyebrow={NEWS_CONTENT.eyebrow}
          title={NEWS_CONTENT.heading}
          intro={NEWS_CONTENT.intro}
          theme="light"
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {NEWS_CONTENT.topics.map((topic, index) => (
            <div
              key={topic}
              data-reveal="auto"
              data-reveal-delay={String((index % 4) + 1)}
              className="luxury-card rounded-2xl border border-ivory-200 bg-ivory-50/70 p-6"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-500">
                Updates Channel
              </p>
              <h3 className="mt-2 font-display text-lg font-semibold text-navy-900">
                {topic}
              </h3>
              <p className="mt-2 text-xs text-ink-600">
                Official notices will be posted once released.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
