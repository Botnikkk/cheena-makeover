import { formatPrice, mergePrices } from "./usePrices";

// The real config reads REACT_APP_* from your .env (CRA loads it during tests too),
// so pin the fallback values here to keep these tests independent of your setup.
jest.mock("./config", () => {
  const fallback = { hd: "FALLBACK", air: "FALLBACK" };
  return { PRICES: { bridal: fallback, party: fallback, cocktail: fallback } };
});
jest.mock("./sanityClient", () => ({ fetchPrices: () => Promise.resolve({}) }));

test("formats numbers with Indian grouping and rejects anything that isn't a valid number", () => {
  expect(formatPrice(15000)).toBe("15,000");
  expect(formatPrice(150000)).toBe("1,50,000");
  expect(formatPrice(0)).toBe("0");
  expect(formatPrice(-1)).toBeNull();
  expect(formatPrice("15000")).toBeNull();
  expect(formatPrice(undefined)).toBeNull();
  expect(formatPrice(NaN)).toBeNull();
});

test("shows a placeholder while Sanity is still loading", () => {
  const prices = mergePrices(undefined);
  expect(prices.bridal.hd).toBe("\u2026");
  expect(prices.cocktail.air).toBe("\u2026");
});

test("uses Sanity values and falls back per field when one is missing", () => {
  const prices = mergePrices({ bridalHd: 25000, partyAir: 8000 });
  expect(prices.bridal.hd).toBe("25,000");
  expect(prices.party.air).toBe("8,000");
  expect(prices.bridal.air).toBe("FALLBACK");
});

test("falls back entirely when the request failed or the document doesn't exist", () => {
  expect(mergePrices({}).party.hd).toBe("FALLBACK");
});