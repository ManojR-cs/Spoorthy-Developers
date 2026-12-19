import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROJECT_IMAGE_REGISTRY } from "@/data/projectImages";
import type { ProjectImageId } from "@/data/projectImages";
import { GALLERY_CONTENT } from "@/data/siteContent";
import { SECTION_IDS } from "@/lib/constants";

const galleryRows: readonly (readonly ProjectImageId[])[] = [
  ["illustrative-township-aerial", "illustrative-residential-home", "illustrative-landscaped-road", "illustrative-residential-area"],
  ["illustrative-landscaped-road", "illustrative-township-aerial", "illustrative-residential-area", "illustrative-residential-home"],
  ["illustrative-residential-area", "illustrative-landscaped-road", "illustrative-residential-home", "illustrative-township-aerial"],
];

export function Gallery() {
  return (
    <section
      id={SECTION_IDS.gallery}
      className="scroll-mt-24 overflow-x-clip bg-navy-900 py-10 text-ivory-50 sm:py-12 lg:py-12"
      aria-label={GALLERY_CONTENT.heading}
    >
      <div className="container-editorial">
        <SectionHeading
          eyebrow={GALLERY_CONTENT.eyebrow}
          title={GALLERY_CONTENT.heading}
          intro={GALLERY_CONTENT.intro}
          theme="dark"
        />
        <p className="gallery-disclosure" data-reveal="up">
          All photographs below are illustrative references only and do not depict verified Spoorthy Developers projects.
        </p>
      </div>

      <div className="gallery-marquee" aria-label="Illustrative residential development imagery">
        {galleryRows.map((row, rowIndex) => (
          <div
            className={`gallery-marquee__viewport gallery-marquee__viewport--${rowIndex + 1}`}
            key={`gallery-row-${rowIndex + 1}`}
            tabIndex={0}
            role="region"
            aria-label={`Illustrative image row ${rowIndex + 1}. Focus to pause movement.`}
          >
            <div className="gallery-marquee__track">
              {[false, true].map((isDuplicate) => (
                <div
                  className="gallery-marquee__group"
                  key={`${rowIndex}-${isDuplicate ? "duplicate" : "original"}`}
                  aria-hidden={isDuplicate ? true : undefined}
                >
                  {row.map((imageId, imageIndex) => {
                    const image = PROJECT_IMAGE_REGISTRY[imageId];
                    return (
                      <div className="gallery-marquee__image" key={`${imageId}-${imageIndex}`}>
                        <Image
                          src={image.path}
                          alt={isDuplicate ? "" : image.alt}
                          fill
                          sizes="(max-width: 639px) 72vw, (max-width: 1023px) 44vw, 30vw"
                          className="gallery-marquee__asset"
                        />
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
