import contourManifest from "../../../docs/contour-asset-manifest.json";
import { contour } from "../contour";

type ManifestEntry = (typeof contourManifest)[number];
export type MediaImage = Pick<ManifestEntry, "width" | "height" | "alt" | "focalPoint"> & {
  src: string;
};

const manifests = { contour: contourManifest };
const assets = new Map<string, MediaImage>();
for (const [collection, manifest] of Object.entries(manifests)) {
  for (const { id, path, width, height, alt, focalPoint } of manifest) {
    if (!path.startsWith("public/")) continue;
    const key = collection + "/" + id;
    if (assets.has(key)) throw new Error("Duplicate media key: " + key);
    assets.set(key, { src: path.replace(/^public\//, "/"), width, height, alt, focalPoint });
  }
}

export function collectionImage(collection: keyof typeof manifests, id: string): MediaImage {
  const asset = assets.get(collection + "/" + id);
  if (!asset) throw new Error(`Missing media: ${collection}/${id}`);
  return asset;
}

export const contourFinishes = contour.variants.map((variant) => ({
  ...variant,
  views: {
    Front: collectionImage("contour", variant.id + ".front"),
    Angle: collectionImage("contour", variant.id + ".three-quarter"),
    Dial: collectionImage("contour", variant.id + ".dial-macro"),
  },
}));
export type Finish = (typeof contourFinishes)[number];
