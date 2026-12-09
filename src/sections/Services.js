import React from "react";

import ServiceChooser from "../components/ServiceChooser";
import usePrices from "../lib/usePrices";

export default function Services() {
  const prices = usePrices();
  const CARDS = [
    { title: "Bridal", price: prices.bridal.hd, to: "/bridalcocktail" },
    { title: "Party", price: prices.party.hd, to: "/party" },
  ];

  return <ServiceChooser id="services" className="section Services" title="Services" cards={CARDS} />;
}
