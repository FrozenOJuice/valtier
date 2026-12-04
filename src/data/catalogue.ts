import { apertureCollection } from "./aperture";
import { bloom, bloomPrice } from "./bloom";
import { collectionImage, bloomFinishes, bloomSidePhoto, type MediaImage } from "./media";

export type CatalogueProduct = {
  id: string;
  archived: boolean;
  name: string;
  reference: string;
  description: string;
  dial: string;
  dialId: string;
  colour: string;
  collection: string;
  collectionSlug: string;
  price: string;
  priceInCents: number;
  keywords: string;
  specifications: Record<string, string>;
  views: Record<"Front" | "Angle" | "Dial", MediaImage> &
    Partial<Record<"Profile" | "Caseback", MediaImage>>;
};
export type WatchCollection = {
  constructionHref?: string;
  finishLabel?: string;
  presentation?: "radial" | "shutters";
  tagline: string;
  slug: string;
  name: string;
  description: string;
  image: MediaImage;
  facts: readonly string[];
  archivedProducts?: CatalogueProduct[];
  products: CatalogueProduct[];
};
const finishCopy = {
  ivory: {
    reference: "VT-C39-01",
    description:
      "A warm ivory dial catches the light between applied indices. Brushed steel carries the outline of the 39 mm case into the integrated bracelet.",
  },
  midnight: {
    reference: "VT-C39-02",
    description:
      "A deep blue dial sets the applied indices against a field of fine texture. The integrated steel bracelet follows the edges of the 39 mm case.",
  },
  graphite: {
    reference: "VT-C39-03",
    description:
      "A charcoal dial echoes the darker edges of brushed steel. Applied indices and a date at three o’clock give the textured surface a clear rhythm.",
  },
  verdant: {
    reference: "VT-C39-04",
    description:
      "A forest-green dial brings depth to the cool steel of the case and bracelet. Its fine texture sits beneath a sapphire crystal, framed by applied indices.",
  },
  azure: {
    reference: "VT-C39-05",
    description: "A vivid blue dial meets the cool sheen of the integrated steel bracelet.",
  },
  aureline: {
    reference: "VT-C39-06",
    description:
      "A golden dial brings warmth to the textured surface and its polished indices.",
  },
  rose: {
    reference: "VT-C39-07",
    description:
      "A muted pink dial softens the contrast between brushed steel and polished edges.",
  },
  amaranth: {
    reference: "VT-C39-08",
    description: "A deep magenta dial brings a saturated note to the Bloom case and bracelet.",
  },
};
const dialKeywords = {
  ivory: "cream white",
  midnight: "navy blue",
  graphite: "grey gray charcoal",
  verdant: "forest green",
  azure: "cobalt blue",
  aureline: "gold yellow",
  rose: "pink",
  amaranth: "magenta purple burgundy plum",
};
const bloomProducts = bloomFinishes.map((finish) => ({
  id: "bloom-" + finish.id,
  archived: !bloom.variants.some((variant) => variant.id === finish.id),
  name: bloom.name + " " + finish.name,
  ...finishCopy[finish.id],
  dial: finish.name,
  dialId: finish.id,
  colour: finish.colour,
  collection: bloom.name,
  collectionSlug: "bloom",
  priceInCents: bloom.priceInCents,
  price: bloom.currency + " " + bloomPrice,
  keywords: dialKeywords[finish.id],
  specifications: bloom.specifications,
  views: { ...finish.views, Profile: bloomSidePhoto },
}));
export const bloomCollection: WatchCollection = {
  slug: "bloom",
  presentation: "radial",
  constructionHref: "/craftsmanship",
  finishLabel: "Dial colour",
  tagline: "Chromatic dials",
  name: bloom.name,
  description:
    "Six textured dials, each framed by brushed steel and carried on an integrated bracelet.",
  image: collectionImage("bloom", "verdant.three-quarter"),
  facts: ["39 mm", "Automatic", "100 m"],
  archivedProducts: bloomProducts.filter((p) => p.archived),
  products: bloomProducts.filter((product) => !product.archived),
};
export const collections: WatchCollection[] = [bloomCollection, apertureCollection];
export const activeCatalogueProducts = collections.flatMap(
  (collection) => collection.products,
);
// Older editions remain resolvable for saved selections, orders and Journal links.
export const catalogueProducts = [
  ...activeCatalogueProducts,
  ...collections.flatMap((collection) => collection.archivedProducts ?? []),
];
