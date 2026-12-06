import { SectionHeading } from "@/components/ui/SectionHeading";
import { INFRASTRUCTURE_CONTENT } from "@/data/siteContent";
import { SECTION_IDS } from "@/lib/constants";

export function Infrastructure() {
  return (
    <section
      id={SECTION_IDS.infrastructure}
      className="scroll-mt-24 bg-navy-950 py-16 text-ivory-50 sm:py-20 lg:py-20"
    >
      <div className="container-editorial">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={INFRASTRUCTURE_CONTENT.eyebrow}
            title={INFRASTRUCTURE_CONTENT.heading}
            intro={INFRASTRUCTURE_CONTENT.intro}
            theme="dark"
          />
          <p data-reveal="right" className="text-xs italic text-ivory-200/65 lg:text-right">
            {INFRASTRUCTURE_CONTENT.disclaimer}
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INFRASTRUCTURE_CONTENT.features.map((feature, index) => (
            <div
              key={feature}
              data-reveal="auto"
              data-reveal-delay={String((index % 4) + 1)}
              className="luxury-card luxury-card-dark flex items-center gap-4 rounded-xl border border-gold-400/20 bg-navy-900/75 px-5 py-4"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold-400/40 bg-navy-950 font-mono text-xs text-gold-300">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-sm font-medium text-ivory-100 sm:text-base">
                {feature}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
