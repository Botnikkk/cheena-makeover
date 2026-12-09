import React from "react";

import ServiceChooser from "../components/ServiceChooser";
import usePrices from "../lib/usePrices";

// No `id="services"` here: the home page already owns that id, and a duplicate
// made the header's "SERVICES" link scroll the page we were leaving.
export default function BridalCocktail() {
  const prices = usePrices();
  const CARDS = [
    { title: "Bridal", price: prices.bridal.hd, to: "/bridal" },
    { title: "Cocktail", price: prices.cocktail.hd, to: "/cocktail" },
  ];

  return <ServiceChooser className="section Services BridalCocktail" title="Bridal & Cocktail" cards={CARDS} />;
}
