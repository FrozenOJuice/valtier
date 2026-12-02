import { contour, contourPrice } from "./contour";
import { collectionImage, contourFinishes, type MediaImage } from "./media";

export type CatalogueProduct = {
  id: string;
  name: string;
  dial: string;
  dialId: string;
  colour: string;
  collection: string;
  price: string;
  keywords: string;
  specifications: Record<string, string>;
  views: Record<"Front" | "Angle" | "Dial", MediaImage>;
};
export type WatchCollection = {
  slug: string;
  name: string;
  description: string;
  image: MediaImage;
  feature: MediaImage;
  facts: readonly string[];
  products: CatalogueProduct[];
};
const dialKeywords = {
  ivory: "cream white",
  midnight: "navy blue",
  graphite: "grey gray charcoal",
  verdant: "forest green",
};
export const contourCollection: WatchCollection = {
  slug: "contour",
  name: contour.name,
  description:
    "A textured dial framed by brushed steel. Four finishes share a 39 mm case, an integrated bracelet and an automatic movement.",
  image: collectionImage("contour", "verdant.three-quarter"),
  feature: collectionImage("contour", "graphite.dial-macro"),
  facts: ["39 mm", "Automatic", "100 m"],
  products: contourFinishes.map((finish) => ({
    id: "contour-" + finish.id,
    name: contour.name + " " + finish.name,
    dial: finish.name,
    dialId: finish.id,
    colour: finish.colour,
    collection: contour.name,
    price: contour.currency + " " + contourPrice,
    keywords: dialKeywords[finish.id],
    specifications: contour.specifications,
    views: finish.views,
  })),
};
export const collections: WatchCollection[] = [contourCollection];
export const catalogueProducts = collections.flatMap((collection) => collection.products);
