import { CONTACT_CONTENT } from "@/data/siteContent";
import { MapLocationCard } from "@/components/ui/MapLocationCard";
import { SECTION_IDS } from "@/lib/constants";
import { getOfficeDirectionsUrl, getOfficeMapEmbedUrl, getOfficeMapSearchUrl } from "@/lib/googleMaps";

export function OfficeLocation() {
  return (
    <section
      id={SECTION_IDS.officeLocation}
      className="office-location overflow-x-clip bg-ivory-50 py-16 text-navy-950 sm:py-20"
      aria-labelledby="office-location-title"
    >
      <div className="container-editorial">
        <div className="office-location__layout">
          <div className="office-location__copy" data-reveal="left">
            <p className="office-location__eyebrow">Visit our office</p>
            <h2 id="office-location-title" className="office-location__title font-display">Find Spoorthy Developers</h2>
            <address className="office-location__address">
              <strong>Spoorthy Developers</strong>
              {CONTACT_CONTENT.addressLines.map((line, index) => (
                <span key={line}>{index === CONTACT_CONTENT.addressLines.length - 1 ? `${line.slice(0, -1)}, India.` : line}</span>
              ))}
            </address>
            {!getOfficeMapEmbedUrl() ? (
              <p className="office-location__note">
                The office address opens as a Google Maps search. Add a restricted Maps Embed API key to enable the interactive map.
              </p>
            ) : null}
          </div>

          <div data-reveal="right">
            <MapLocationCard
              eyebrow="Tumakuru · Karnataka"
              title="Spoorthy Developers Office"
              description="Search the supplied office address in Google Maps or plan a route to it."
              embedUrl={getOfficeMapEmbedUrl()}
              embedTitle="Google Map search for the Spoorthy Developers office address in Tumakuru"
              actions={[
                { href: getOfficeMapSearchUrl(), label: "Open in Google Maps", event: "google_maps_reference_click" },
                { href: getOfficeDirectionsUrl(), label: "Get Directions", event: "google_maps_directions_click" },
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
