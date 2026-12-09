import React from "react";

import ServiceDetail from "../components/ServiceDetail";
import usePrices from "../lib/usePrices";

export default function Party() {
  const prices = usePrices();

  return (
    <ServiceDetail
      className="Party"
      title="Party"
      bookingService="Party"
      prices={prices.party}
      inclusions="Makeup • Hair Styling • Draping • Regular false eyelash • Nail paint change"
      exclusions="EXCLUSIONS : Fresh Flowers / Gajra • Hair Extension • Hair Accessories"
    />
  );
}
