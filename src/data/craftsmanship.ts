import type { CatalogueProduct } from "./catalogue";
import { collectionImage, type MediaImage } from "./media";

type Point = { label: string; text: string; x: number; y: number };
export type CraftStudy = {
  topic: string;
  subject: string;
  title: string;
  image: MediaImage;
  points: [Point, Point];
};
export function bloomStudies(product: CatalogueProduct): CraftStudy[] {
  return [
    {
      topic: "Dial",
      subject: product.dial + " dial",
      title: "Texture and indices",
      image: product.views.Dial,
      points: [
        {
          label: "Dial texture",
          text: "Fine relief breaks up the light across the dial. Between the hour markers, the surface changes tone with the angle of view.",
          x: 33,
          y: 47,
        },
        {
          label: "Applied indices",
          text: "The applied hour markers rise above the texture. Their polished edges give each hour a distinct outline.",
          x: 50,
          y: 18,
        },
      ],
    },
    {
      topic: "Crystal",
      subject: product.dial + " · Three-quarter view",
      title: "Under sapphire",
      image: product.views.Angle,
      points: [
        {
          label: "Sapphire crystal",
          text: "A sapphire crystal covers the dial. Its clear surface keeps the hands, indices and date window visible beneath it.",
          x: 43,
          y: 38,
        },
        {
          label: "Crystal surround",
          text: "The steel bezel frames the crystal and separates its transparent face from the brushed case.",
          x: 62,
          y: 20,
        },
      ],
    },
    {
      topic: "Case",
      subject: "Case profile",
      title: "The steel profile",
      image: collectionImage("bloom", "side-profile"),
      points: [
        {
          label: "Brushed case",
          text: "The 39 mm stainless steel case has a brushed flank. Seen from the side, its lines continue into the first bracelet links.",
          x: 35,
          y: 48,
        },
        {
          label: "Polished edge",
          text: "A narrow polished edge catches a brighter line of light above the satin finish.",
          x: 67,
          y: 36,
        },
      ],
    },
    {
      topic: "Bracelet",
      subject: "Steel link detail",
      title: "An integrated line",
      image: collectionImage("bloom", "bracelet-detail"),
      points: [
        {
          label: "Brushed links",
          text: "The visible grain runs along the steel links. Their broad faces carry the brushed finish of the case around the wrist.",
          x: 50,
          y: 48,
        },
        {
          label: "Articulation",
          text: "The gaps between neighbouring links let the bracelet follow a curve. Those dark seams define the pattern from link to link.",
          x: 68,
          y: 69,
        },
      ],
    },
    {
      topic: "Crown",
      subject: "Ivory reference view",
      title: "At three o’clock",
      image: collectionImage("bloom", "crown-detail"),
      points: [
        {
          label: "Crown ridges",
          text: "Ridges around the crown provide a surface to grip. The crown sits on the same axis as the three o’clock marker.",
          x: 81,
          y: 50,
        },
        {
          label: "Date window",
          text: "A framed aperture at three o’clock shows the date against the textured dial.",
          x: 34,
          y: 46,
        },
      ],
    },
    {
      topic: "Movement",
      subject: "Illustrative movement study",
      title: "Through the caseback",
      image: collectionImage("bloom", "caseback"),
      points: [
        {
          label: "Automatic winding",
          text: "In an automatic watch, the rotor turns with the motion of the wrist to wind the mainspring. The curved weight is visible in this illustrative movement study.",
          x: 50,
          y: 57,
        },
        {
          label: "Exhibition caseback",
          text: "A transparent window in the back of the case gives a view of the automatic movement.",
          x: 62,
          y: 41,
        },
      ],
    },
  ];
}

export function apertureStudies(p: CatalogueProduct): CraftStudy[] {
  return [
    {
      topic: "Bridges",
      subject: p.dial + " · movement",
      title: "Across the opening",
      image: p.views.Dial,
      points: [
        {
          label: "Bridge bevel",
          text: "A bright bevel traces the edge of the diagonal bridge. Its narrow reflection makes the thickness of the metal visible.",
          x: 38,
          y: 36,
        },
        {
          label: "Wheel train",
          text: "Between the bridges the wheels remain visible below the hands. The gaps give the movement a second visual plane.",
          x: 61,
          y: 64,
        },
      ],
    },
    {
      topic: "Profile",
      subject: p.dial + " · case",
      title: "The case in section",
      image: p.views.Profile!,
      points: [
        {
          label: "Case flank",
          text: "The round 40 mm case encloses the movement between the front sapphire crystal and the exhibition back.",
          x: 49,
          y: 51,
        },
        {
          label: "Lug",
          text: "The lugs turn down to meet the leather strap, bringing the circular case to a narrower attachment.",
          x: 25,
          y: 53,
        },
      ],
    },
    {
      topic: "Rotor",
      subject: p.dial + " · reverse",
      title: "A moving weight",
      image: p.views.Caseback!,
      points: [
        {
          label: "Winding weight",
          text: "The automatic rotor winds the mainspring as the watch moves. Aperture has a 48-hour power reserve.",
          x: 50,
          y: 59,
        },
        {
          label: "Exhibition back",
          text: "A sapphire window frames the rotor and the finished bridges on the reverse of the movement.",
          x: 40,
          y: 39,
        },
      ],
    },
  ];
}
