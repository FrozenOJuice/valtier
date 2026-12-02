export const contour = {
  name: "Contour",
  currency: "CAD",
  priceInCents: 345000,
  specifications: {
    Case: "39 mm stainless steel",
    Bracelet: "Integrated stainless steel",
    Dial: "Textured",
    Movement: "Automatic",
    Crystal: "Sapphire",
    Caseback: "Exhibition",
    Complication: "Date at 3 o’clock",
    "Water resistance": "100 m",
  },
  variants: [
    { id: "ivory", name: "Ivory", colour: "#E7E0CD" },
    { id: "midnight", name: "Midnight", colour: "#283545" },
    { id: "graphite", name: "Graphite", colour: "#565453" },
    { id: "verdant", name: "Verdant", colour: "#344C40" },
  ],
} as const;
export type VariantId = (typeof contour.variants)[number]["id"];
export const contourPrice = new Intl.NumberFormat("en-CA", {
  style: "currency",
  currency: contour.currency,
  maximumFractionDigits: 0,
}).format(contour.priceInCents / 100);
