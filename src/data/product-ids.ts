import { contour } from "./contour";

export const collectionDefinitions = { contour } as const;
export const productIds: ReadonlySet<string> = new Set(
  Object.entries(collectionDefinitions).flatMap(([slug, collection]) =>
    collection.variants.map((finish) => slug + "-" + finish.id),
  ),
);
