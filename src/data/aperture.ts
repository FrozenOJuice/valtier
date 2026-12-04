import type { CatalogueProduct, WatchCollection } from "./catalogue";
import type { MediaImage } from "./media";
import { apertureOutlines } from "./media/watch-outlines";

export const editions = [
  {
    id: "argent",
    name: "Argent",
    material: "Polished stainless steel",
    finish: "Silver",
    strap: "Black leather",
    cents: 750000,
    colour: "#c7cbd2",
  },
  {
    id: "obsidian",
    name: "Obsidian",
    material: "Black titanium",
    finish: "Graphite and copper",
    strap: "Black leather",
    cents: 820000,
    colour: "#95573f",
  },
  {
    id: "cobalt",
    name: "Cobalt",
    material: "Titanium",
    finish: "Metallic blue and silver",
    strap: "Dark blue leather",
    cents: 890000,
    colour: "#426ab6",
  },
  {
    id: "aurum",
    name: "Aurum",
    material: "Rose gold",
    finish: "Champagne and gold",
    strap: "Dark brown leather",
    cents: 1250000,
    colour: "#cc9369",
  },
  {
    id: "nocturne",
    name: "Nocturne",
    material: "Platinum",
    finish: "Deep violet and silver",
    strap: "Black leather",
    cents: 1850000,
    colour: "#805699",
  },
] as const;

type ApertureFinish = (typeof editions)[number]["id"];
type AperturePhotoRole = "front" | "angle" | "dial" | "profile" | "caseback" | "still";

export function aperturePhoto(id: ApertureFinish, role: AperturePhotoRole): MediaImage {
  const studio =
    role === "front" ||
    role === "angle" ||
    (id === "nocturne" && (role === "caseback" || role === "dial"));
  const edge = studio ? 1254 : 504;
  const file =
    role === "angle" && id !== "nocturne"
      ? "angle-studio-v2"
      : role + (studio ? "-studio" : "");
  const subject = {
    front: "front view",
    angle: "three-quarter view",
    dial: "openworked bridges, close detail",
    profile: "case and crown in profile",
    caseback: "exhibition caseback and automatic rotor",
    still: "on a polished stone plinth",
  }[role];
  return {
    src: `/products/aperture/${id}/${file}.webp`,
    outline: studio ? undefined : apertureOutlines[id]?.[role],
    width: edge,
    height: edge,
    focalPoint: { x: 0.5, y: 0.5 },
    alt: "Aperture " + editions.find((e) => e.id === id)!.name + ", " + subject,
  };
}
const products: CatalogueProduct[] = editions.map((e, i) => ({
  id: "aperture-" + e.id,
  name: "Aperture " + e.name,
  reference: "VT-A40-0" + (i + 1),
  archived: false,
  description:
    (e.id === "nocturne" ? "The flagship of Aperture. " : "") +
    e.finish +
    " bridges span the open movement within a 40 mm " +
    e.material.toLowerCase() +
    " case. A " +
    e.strap.toLowerCase() +
    " strap follows the line of its lugs.",
  dial: e.name,
  dialId: e.id,
  colour: e.colour,
  collection: "Aperture",
  collectionSlug: "aperture",
  priceInCents: e.cents,
  price: "CAD $" + (e.cents / 100).toLocaleString("en-CA"),
  keywords: e.finish + " " + e.material,
  specifications: {
    Case: "40 mm " + e.material,
    Movement: "Openworked automatic mechanical",
    "Power reserve": "48 hours",
    Bridges: e.finish,
    Strap: e.strap,
    Crystal: "Sapphire",
    Caseback: "Sapphire exhibition",
    "Water resistance": "50 m",
  },
  views: {
    Front: aperturePhoto(e.id, "front"),
    Angle: aperturePhoto(e.id, "angle"),
    Dial: aperturePhoto(e.id, "dial"),
    Profile: aperturePhoto(e.id, "profile"),
    Caseback: aperturePhoto(e.id, "caseback"),
  },
}));
export const apertureCollection: WatchCollection = {
  slug: "aperture",
  presentation: "shutters",
  constructionHref: "/craftsmanship?collection=aperture",
  finishLabel: "Material edition",
  tagline: "Openworked mechanics",
  name: "Aperture",
  description:
    "Architectural bridges reveal the automatic movement in five material editions.",
  image: aperturePhoto("nocturne", "still"),
  facts: ["40 mm", "Openworked automatic", "48 hours"],
  products,
};
