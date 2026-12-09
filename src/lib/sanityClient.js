import { createClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";

export const client = createClient({
  projectId: "9vwj1j8e",
  dataset: "production",
  useCdn: true,
  apiVersion: "2023-01-01",
});

const builder = createImageUrlBuilder(client);

export const urlFor = (source) => builder.image(source);

// One request returns everything the site reads from Sanity, so adding prices
// costs no extra API calls:
//  - images: only the fields the gallery renders, only the categories it shows,
//    and only documents that actually have an image (an incomplete document would
//    otherwise make urlFor() throw). Newest first, so the order is stable.
//  - prices: the single "prices" document (null until it has been published).
const SITE_QUERY = `{
  "images": *[_type == "galleryImage" && category in ["Bridal", "Party"] && defined(image.asset)]
    | order(_createdAt desc){ _id, title, category, image },
  "prices": *[_type == "prices" && _id == "prices"][0]{
    bridalHd, bridalAir, partyHd, partyAir, cocktailHd, cocktailAir
  }
}`;

let siteRequest = null;

// The request is shared and cached for the lifetime of the page, so navigating
// away from and back to a page doesn't refetch. A failed request is not cached,
// so it can be retried.
function fetchSiteData() {
  if (!siteRequest) {
    siteRequest = client.fetch(SITE_QUERY).catch((error) => {
      siteRequest = null;
      throw error;
    });
  }
  return siteRequest;
}

/** Gallery images grouped by category. */
export function fetchGalleryImages() {
  return fetchSiteData().then(({ images }) => ({
    Bridal: images.filter((item) => item.category === "Bridal"),
    Party: images.filter((item) => item.category === "Party"),
  }));
}

/** Raw price fields from Sanity (numbers), or {} if the document doesn't exist yet. */
export function fetchPrices() {
  return fetchSiteData().then(({ prices }) => prices || {});
}
