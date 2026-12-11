import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BRAND_INFO, INFRASTRUCTURE_CONTENT } from "@/data/siteContent";
import { SECTION_IDS } from "@/lib/constants";

const infrastructureGroups = [
  {
    title: "Roads & Movement",
    features: INFRASTRUCTURE_CONTENT.features.slice(0, 2),
  },
  {
    title: "Utilities & Water Systems",
    features: [
      ...INFRASTRUCTURE_CONTENT.features.slice(2, 4),
      ...INFRASTRUCTURE_CONTENT.features.slice(9, 11),
    ],
  },
  {
    title: "Drainage & Green Infrastructure",
    features: INFRASTRUCTURE_CONTENT.features.slice(4, 9),
  },
];

export function Infrastructure() {
  return (
    <section
      id={SECTION_IDS.infrastructure}
      className="scroll-mt-24 bg-navy-950 py-16 text-ivory-50 sm:py-20 lg:py-24"
    >
      <div className="container-editorial">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={INFRASTRUCTURE_CONTENT.eyebrow}
            title={INFRASTRUCTURE_CONTENT.heading}
            intro={INFRASTRUCTURE_CONTENT.intro}
            theme="dark"
          />
          <p data-reveal="right" className="max-w-sm border-l border-gold-400/50 pl-4 text-sm leading-relaxed text-ivory-200/75 lg:text-right">
            {INFRASTRUCTURE_CONTENT.disclaimer}
          </p>
        </div>

        <div className="infrastructure-layout mt-10 grid items-stretch gap-9 lg:mt-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
          <figure data-reveal="left" className="infrastructure-visual">
            <div className="infrastructure-visual__frame luxury-image-frame cinematic-image-frame relative aspect-[4/3] overflow-hidden rounded-2xl border border-gold-400/30 bg-navy-900 sm:aspect-[16/10] lg:aspect-auto lg:min-h-[34rem]" data-luxury-image>
              <Image
                src={BRAND_INFO.infrastructureVisualPath}
                alt="Illustrative aerial view of a planned plotted township"
                fill
                sizes="(max-width: 1023px) 100vw, 44vw"
                className="object-cover"
              />
            </div>
          </figure>

          <div className="infrastructure-groups">
            {infrastructureGroups.map((group, groupIndex) => (
              <div
                key={group.title}
                data-reveal={groupIndex % 2 === 0 ? "right" : "up"}
                className="infrastructure-group"
              >
                <h3 className="font-display text-xl font-semibold text-ivory-50 sm:text-2xl">
                  {group.title}
                </h3>
                <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                  {group.features.map((feature) => (
                    <li key={feature} className="infrastructure-feature">
                      <span className="infrastructure-feature__rule" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
