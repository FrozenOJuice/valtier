import type { collectionDefinitions } from "./product-ids";
import { contourStudies, type CraftStudy } from "./craftsmanship";
import { contour, contourPrice } from "./contour";
import { collectionImage, contourFinishes, type MediaImage } from "./media";

export type CatalogueProduct = {
  id: string;
  name: string;
  reference: string;
  description: string;
  dial: string;
  dialId: string;
  colour: string;
  collection: string;
  price: string;
  priceInCents: number;
  keywords: string;
  specifications: Record<string, string>;
  views: Record<"Front" | "Angle" | "Dial", MediaImage>;
};
export type WatchCollection = {
  studies?: (product: CatalogueProduct) => CraftStudy[];
  slug: string;
  name: string;
  description: string;
  image: MediaImage;
  feature: MediaImage;
  facts: readonly string[];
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
};
const dialKeywords = {
  ivory: "cream white",
  midnight: "navy blue",
  graphite: "grey gray charcoal",
  verdant: "forest green",
};
export const contourCollection: WatchCollection = {
  slug: "contour",
  studies: contourStudies,
  name: contour.name,
  description:
    "Four textured dials, each framed by brushed steel and carried on an integrated bracelet.",
  image: collectionImage("contour", "verdant.three-quarter"),
  feature: collectionImage("contour", "graphite.dial-macro"),
  facts: ["39 mm", "Automatic", "100 m"],
  products: contourFinishes.map((finish) => ({
    id: "contour-" + finish.id,
    name: contour.name + " " + finish.name,
    ...finishCopy[finish.id],
    dial: finish.name,
    dialId: finish.id,
    colour: finish.colour,
    collection: contour.name,
    priceInCents: contour.priceInCents,
    price: contour.currency + " " + contourPrice,
    keywords: dialKeywords[finish.id],
    specifications: contour.specifications,
    views: finish.views,
  })),
};
export const collections = Object.values({ contour: contourCollection } satisfies Record<
  keyof typeof collectionDefinitions,
  WatchCollection
>);
export const catalogueProducts = collections.flatMap((collection) => collection.products);
