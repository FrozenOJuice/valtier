import bloomManifest from "../../../docs/bloom-asset-manifest.json";
import { bloomFinishesById } from "../bloom";
import { bloomOutlines } from "./watch-outlines";

type ManifestEntry = (typeof bloomManifest)[number];
export type MediaImage = Pick<ManifestEntry, "width" | "height" | "alt" | "focalPoint"> & {
  src: string;
  outline?: string;
  dialTreatment?: { colour: string; mask: string };
  neutralCaseMask?: string;
};

const manifests = { bloom: bloomManifest };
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

export const bloomSidePhoto = collectionImage("bloom", "full-side-profile");

// Dial masks are registered against the matching reference views until dedicated masters arrive.
const frontDial = "27% 21.3% at 47.2% 42.1%";
const front = `ellipse(${frontDial})`;
const frontCaseMask = `radial-gradient(ellipse ${frontDial}, transparent 98%, black 101%)`;
const dial = "ellipse(41.2% 42.1% at 50% 49.7%)";
const angle = {
  ivory: "ellipse(23% 20% at 48% 42%)",
  midnight: "ellipse(23% 19% at 45.8% 42%)",
};
type BloomFinishId = (typeof bloomFinishesById)[number]["id"];
const colourStudies: Partial<
  Record<BloomFinishId, { base: keyof typeof angle; colour: string }>
> = {
  azure: { base: "midnight", colour: "#275afb" },
  aureline: { base: "ivory", colour: "#d3940c" },
  rose: { base: "ivory", colour: "#d05d77" },
  amaranth: { base: "midnight", colour: "#d52383" },
};
export const bloomFinishes = bloomFinishesById.map((variant) => {
  const study = colourStudies[variant.id];
  const source = study?.base ?? variant.id;
  const hasAngleCutout = source !== "graphite";
  function view(
    role: string,
    outline: string | undefined,
    mask: string,
    description: string,
  ): MediaImage {
    const image = { ...collectionImage("bloom", source + "." + role), outline };
    if (!study) return image;
    return {
      ...image,
      alt: description,
      dialTreatment: { colour: study.colour, mask },
    };
  }
  return {
    ...variant,
    views: {
      Front: {
        ...view(
          "front",
          bloomOutlines.front,
          front,
          "Bloom " + variant.name + " front colour study",
        ),
        neutralCaseMask: frontCaseMask,
      },
      Angle: view(
        hasAngleCutout ? "angle-cutout" : "three-quarter",
        hasAngleCutout ? undefined : bloomOutlines.angle.graphite,
        study ? angle[study.base] : "",
        "Bloom " + variant.name + " angled colour study",
      ),
      Dial: view(
        "dial-macro",
        undefined,
        dial,
        "Close-up of the Bloom " + variant.name + " dial colour study",
      ),
    },
  };
});
