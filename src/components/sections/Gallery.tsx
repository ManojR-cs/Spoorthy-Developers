import { SectionHeading } from "@/components/ui/SectionHeading";
import { GALLERY_CONTENT } from "@/data/siteContent";
import { SECTION_IDS } from "@/lib/constants";

export function Gallery() {
  return (
    <section
      id={SECTION_IDS.gallery}
      className="scroll-mt-24 bg-navy-900 py-16 text-ivory-50 sm:py-20 lg:py-20"
    >
      <div className="container-editorial">
        <SectionHeading
          eyebrow={GALLERY_CONTENT.eyebrow}
          title={GALLERY_CONTENT.heading}
          intro={GALLERY_CONTENT.intro}
          theme="dark"
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {GALLERY_CONTENT.categories.map((category, index) => (
            <div
              key={category}
              data-reveal="auto"
              data-reveal-delay={String((index % 4) + 1)}
              className="luxury-card luxury-card-dark flex min-h-[140px] flex-col justify-between rounded-2xl border border-dashed border-gold-400/30 bg-navy-950/60 p-6"
            >
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-300/80">
                Media Category
              </span>
              <h3 className="mt-3 font-display text-lg font-medium text-ivory-50">
                {category}
              </h3>
              <p className="mt-2 text-xs text-ivory-200/55">
                Awaiting verified site photography
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
