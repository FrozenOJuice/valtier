export const bloom = {
  name: "Bloom",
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
    { id: "ivory", name: "Ivory", colour: "#d9d7c6" },
    { id: "azure", name: "Azure", colour: "#426ef0" },
    { id: "verdant", name: "Verdant", colour: "#2a8766" },
    { id: "aureline", name: "Aureline", colour: "#ce9e38" },
    { id: "rose", name: "Rose", colour: "#c67887" },
    { id: "amaranth", name: "Amaranth", colour: "#a33469" },
  ],
  archive: [
    { id: "midnight", name: "Midnight", colour: "#283545" },
    { id: "graphite", name: "Graphite", colour: "#565453" },
  ],
} as const;
export const bloomFinishesById = [...bloom.variants, ...bloom.archive];
export type VariantId = (typeof bloom.variants)[number]["id"];
export const bloomPrice = new Intl.NumberFormat("en-CA", {
  style: "currency",
  currency: bloom.currency,
  maximumFractionDigits: 0,
}).format(bloom.priceInCents / 100);
