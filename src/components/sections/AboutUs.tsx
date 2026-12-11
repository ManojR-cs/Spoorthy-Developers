import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedStatValue } from "@/components/ui/AnimatedStatValue";
import { ABOUT_CONTENT, BRAND_INFO } from "@/data/siteContent";
import { SECTION_IDS } from "@/lib/constants";

export function AboutUs() {
  return (
    <section
      id={SECTION_IDS.about}
      className="scroll-mt-24 bg-ivory-50 py-16 text-ink-900 sm:py-20 lg:py-24"
    >
      <div className="container-editorial">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-7" data-reveal="left">
            <SectionHeading
              eyebrow={ABOUT_CONTENT.eyebrow}
              title={ABOUT_CONTENT.heading}
              theme="light"
            />

            <div className="mt-6 border-l-2 border-gold-400 pl-5">
              <p className="font-display text-xl font-medium text-navy-900 sm:text-2xl">
                {ABOUT_CONTENT.introTitle}
              </p>
              <p className="mt-1 text-sm font-medium uppercase tracking-[0.18em] text-gold-500">
                {ABOUT_CONTENT.introSubtitle}
              </p>
            </div>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-600 sm:text-[1.0625rem]">
              {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5" data-reveal="right">
            <div className="luxury-card luxury-card-dark overflow-hidden rounded-2xl border border-ivory-200 bg-navy-900 shadow-xl">
              <div className="luxury-image-frame cinematic-image-frame relative aspect-[4/3] w-full overflow-hidden bg-navy-800" data-luxury-image>
                <Image
                  src={BRAND_INFO.proprietorPhotoPath}
                  alt={`${BRAND_INFO.proprietor}, ${BRAND_INFO.proprietorRole}`}
                  width={800}
                  height={600}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="p-6 text-ivory-50 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-300">
                  Leadership
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold text-ivory-50">
                  {BRAND_INFO.proprietor}
                </h3>
                <p className="mt-1 text-sm text-ivory-200/80">
                  {BRAND_INFO.proprietorRole}
                </p>
                <p className="mt-3 text-xs uppercase tracking-[0.2em] text-ivory-200/60">
                  {BRAND_INFO.location}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Integrated Company Statistics (full-width balanced grid inside About Us) */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
          {ABOUT_CONTENT.stats.map((stat, index) => (
            <div
              key={stat.label}
              data-reveal="auto"
              data-reveal-delay={String((index % 4) + 1)}
              className="luxury-card rounded-2xl border border-ivory-200 bg-white p-5 shadow-sm sm:p-6"
            >
              <p className="font-display text-3xl font-semibold text-navy-900 sm:text-4xl">
                <AnimatedStatValue value={stat.value} />
              </p>
              <p className="mt-1.5 text-sm font-semibold uppercase tracking-wider text-gold-500">
                {stat.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink-600 sm:text-sm">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Vision, Mission & Core Values */}
        <div className="about-principles mt-10 lg:mt-12">
          <div className="grid gap-8 md:grid-cols-2 md:gap-10">
            <figure data-reveal="left" className="about-principle">
              <figcaption className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-500">
                Vision
              </figcaption>
              <blockquote className="mt-3 max-w-xl font-display text-xl leading-relaxed text-navy-900 sm:text-2xl lg:text-[1.7rem]">
                <span className="editorial-quote-mark" aria-hidden="true">“</span>
                {ABOUT_CONTENT.vision}
                <span className="editorial-quote-mark" aria-hidden="true">”</span>
              </blockquote>
            </figure>

            <figure data-reveal="right" className="about-principle">
              <figcaption className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-500">
                Mission
              </figcaption>
              <blockquote className="mt-3 max-w-xl font-display text-xl leading-relaxed text-navy-900 sm:text-2xl lg:text-[1.7rem]">
                <span className="editorial-quote-mark" aria-hidden="true">“</span>
                {ABOUT_CONTENT.mission}
                <span className="editorial-quote-mark" aria-hidden="true">”</span>
              </blockquote>
            </figure>
          </div>

          <div data-reveal="up" className="about-values mt-9 border-y border-gold-500/30 py-6 sm:py-7">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-500">
              Core Values
            </h3>
            <ul className="about-values__list mt-4 grid gap-y-3 text-sm font-medium text-ink-900 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-5">
              {ABOUT_CONTENT.coreValues.map((value) => (
                <li key={value} className="about-values__item">{value}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
