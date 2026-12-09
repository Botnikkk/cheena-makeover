import { useEffect, useState } from "react";

import { PRICES as FALLBACK_PRICES } from "./config";
import { fetchPrices } from "./sanityClient";

// Shown for the instant before Sanity answers, so a stale fallback price never flashes.
const LOADING = "\u2026";

// Where each price lives in the Sanity "prices" document.
const FIELDS = {
  bridal: { hd: "bridalHd", air: "bridalAir" },
  party: { hd: "partyHd", air: "partyAir" },
  cocktail: { hd: "cocktailHd", air: "cocktailAir" },
};

// Sanity stores plain numbers; show them with Indian digit grouping (15000 -> "15,000").
export const formatPrice = (value) =>
  typeof value === "number" && Number.isFinite(value) && value >= 0
    ? value.toLocaleString("en-IN")
    : null;

/**
 * Builds { bridal: { hd, air }, party: {...}, cocktail: {...} }.
 *  - remote === undefined: still loading -> placeholder
 *  - otherwise: the Sanity number if it's valid, else the build-time fallback
 */
export function mergePrices(remote) {
  const result = {};
  Object.keys(FIELDS).forEach((service) => {
    result[service] = {};
    Object.keys(FIELDS[service]).forEach((type) => {
      result[service][type] =
        remote === undefined
          ? LOADING
          : formatPrice(remote[FIELDS[service][type]]) ?? FALLBACK_PRICES[service][type];
    });
  });
  return result;
}

// Remembered after the first answer so moving between pages never shows the placeholder again.
let loaded;

export default function usePrices() {
  const [remote, setRemote] = useState(loaded);

  useEffect(() => {
    if (loaded !== undefined) return undefined;
    let cancelled = false;
    fetchPrices()
      .then((data) => {
        loaded = data;
        if (!cancelled) setRemote(data);
      })
      .catch((error) => {
        console.error(error);
        // Not cached in `loaded`, so a later page can retry; this one uses the fallback.
        if (!cancelled) setRemote({});
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return mergePrices(remote);
}