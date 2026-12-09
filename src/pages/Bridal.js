import React from "react";

import ServiceDetail from "../components/ServiceDetail";
import usePrices from "../lib/usePrices";

export default function Bridal() {
  const prices = usePrices();

  return (
    <ServiceDetail
      className="Bridal"
      title="Bridal"
      bookingService="Bridal"
      prices={prices.bridal}
      inclusions="Makeup • Hair Styling • Hair Extension • Hair Accessories • Draping • Regular false eyelash • Nail paint change"
      exclusions="EXCLUSIONS : Fresh Flowers / Gajra"
    />
  );
}
