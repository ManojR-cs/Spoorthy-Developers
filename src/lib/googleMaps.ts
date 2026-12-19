const OFFICE_ADDRESS =
  "Spoorthy Developers, 2nd Cross, C.B. Extension, Behind Chennanjappa Hostel, Upparahalli, Tumakuru – 572102, Karnataka, India";

/** Maps Embed API key is optional; when absent, office pages use address search links. */
const mapsEmbedApiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_API_KEY?.trim();

export function getOfficeMapSearchUrl(): string {
  const url = new URL("https://www.google.com/maps/search/");
  url.searchParams.set("api", "1");
  url.searchParams.set("query", OFFICE_ADDRESS);
  return url.toString();
}

export function getOfficeDirectionsUrl(): string {
  const url = new URL("https://www.google.com/maps/dir/");
  url.searchParams.set("api", "1");
  url.searchParams.set("destination", OFFICE_ADDRESS);
  return url.toString();
}

export function getOfficeMapEmbedUrl(): string | null {
  if (!mapsEmbedApiKey) return null;
  const url = new URL("https://www.google.com/maps/embed/v1/place");
  url.searchParams.set("key", mapsEmbedApiKey);
  url.searchParams.set("q", OFFICE_ADDRESS);
  return url.toString();
}
