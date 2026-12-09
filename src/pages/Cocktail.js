import React from "react";

import ServiceDetail from "../components/ServiceDetail";
import usePrices from "../lib/usePrices";

export default function Cocktail() {
  const prices = usePrices();

  return (
    <ServiceDetail
      className="Cocktail"
      title="Cocktail Makeup"
      bookingService="Cocktail"
      prices={prices.cocktail}
      inclusions="Makeup • Hair Styling • Draping • Regular false eyelash • Nail paint change"
      exclusions="EXCLUSIONS : Fresh Flowers / Gajra • Hair Extension • Hair Accessories"
    />
  );
}
