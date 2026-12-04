import { aperturePhoto } from "../aperture";
import { collectionImage, type MediaImage } from "../media";

type Plate = { image: MediaImage; caption: string };
type Chapter = { title: string; paragraphs: string[]; plate?: Plate; pull?: string };
export type Article = {
  slug: string;
  title: string;
  section: string;
  description: string;
  published: string;
  collection: string;
  opening: "portrait" | "pair" | "bench" | "wide";
  cover: Plate;
  companion?: Plate;
  thumbnail?: MediaImage;
  chapters: Chapter[];
  productId: string;
  related: string[];
};
const bloomPlate = (id: string, caption: string): Plate => ({
  image: collectionImage("bloom", id),
  caption,
});

export const articles: Article[] = [
  {
    slug: "the-design-of-bloom",
    title: "The design of Bloom",
    section: "Design",
    published: "2026-12-02",
    collection: "bloom",
    description:
      "How a round dial, a steel case and an integrated bracelet share one outline.",
    opening: "portrait",
    thumbnail: collectionImage("bloom", "side-profile"),
    cover: bloomPlate(
      "ivory.three-quarter",
      "On Bloom Ivory, the bezel sits inside the steel shoulders that lead into the bracelet.",
    ),
    chapters: [
      {
        title: "Begin with the outline",
        paragraphs: [
          "Cover the dial in a front view of Bloom and the watch still has a recognisable shape. Two shoulders run in towards the first bracelet links. A little steel remains visible on either side of the circle. That space gives the dial a frame and gives the bracelet a place to begin.",
          "Valtier began with a design study for an everyday mechanical watch. The six finishes share a silhouette that you can trace in a single pass. The 39 mm diameter fixes one measurement. The way the sides slope away from that circle decides how much of the watch you actually see.",
        ],
      },
      {
        title: "A tool for reading",
        paragraphs: [
          "Inside the bezel there are two jobs to do at a glance. The hands need to stand clear of the textured ground, and the hour markers need to tell you where their tips are pointing. The polished edges of the applied indices pick up light even as the field around them changes tone.",
          "The date takes the place of a marker at three o’clock. Its small rectangular frame answers the straight sides of the other indices. Look across from nine to three and the crown, date and centre of the hands fall along the same axis.",
        ],
        plate: bloomPlate(
          "crown-detail",
          "The crown and framed date share the three o’clock axis on the Ivory study.",
        ),
      },
      {
        title: "Keep one thing constant",
        paragraphs: [
          "All six Bloom finishes share the same case, bracelet and dial layout. On Ivory, the pale dial brings the outline of the hands and their shadows into view. Verdant puts a darker ground behind the polished markers. In both, the ring of steel around the dial is just as visible.",
        ],
      },
    ],
    productId: "bloom-ivory",
    related: ["the-integrated-bracelet", "the-art-of-dial-finishing"],
  },
  {
    slug: "the-art-of-dial-finishing",
    title: "The art of dial finishing",
    section: "Surface",
    published: "2026-12-02",
    collection: "bloom",
    description:
      "Ivory and Verdant show how the same texture reads differently on a light and a dark dial.",
    opening: "pair",
    cover: bloomPlate(
      "ivory.dial-macro",
      "Ivory brings out the small shadows between the raised marks.",
    ),
    companion: bloomPlate(
      "verdant.dial-macro",
      "Highlights catch the raised pattern on Bloom Verdant.",
    ),
    chapters: [
      {
        title: "Look between the markers",
        paragraphs: [
          "Start in the open patch of dial below the wordmark. At a distance it reads as one colour. Come closer and the field breaks into rows of small highlights, with a narrow shadow beside each one. Those light and dark edges make the surface legible even in a still photograph.",
          "Consider a stamped dial. A die presses relief into the blank. Plating or another colour treatment can follow, changing the way the raised surfaces reflect light. Texture and colour can therefore be designed separately. The paired Bloom studies let you examine the effect of changing the colour while keeping the relief.",
          "Finishing a dial involves deciding what the light should pick out first. A broad, even reflection can obscure a hand. A very active ground can do the same by filling every gap with detail. For Bloom the pattern is fine enough to read as a field when the whole watch is in view.",
        ],
      },
      {
        title: "A marker above the surface",
        paragraphs: [
          "An applied index has height. The edge facing the light can appear nearly white while its opposite side falls dark. Underneath it, the textured dial carries on in a different rhythm. That small change of plane gives the eye a fixed point from which to read the time.",
          "The date adds a third kind of edge. Around its numeral the dial stops, giving way to a narrow frame and the disc beneath. Compare it with the nearest index. One detail projects from the face and the other opens into it, yet both remain readable against the pattern.",
        ],
        pull: "One detail projects from the face and the other opens into it.",
      },
      {
        title: "Light and dark",
        paragraphs: [
          "On Ivory, the shadow along an index can be easier to follow than its bright top. On Verdant, the polished face of the same marker stands clear of the green. The contrast changes again where a hand passes directly over an index.",
          "Move from the close studies back to the front views. The dial occupies just part of the image now, and much of the texture disappears. The hour markers are still easy to find. That change of scale is a useful test of what the finish contributes to the watch.",
        ],
      },
    ],
    productId: "bloom-verdant",
    related: ["the-design-of-bloom", "the-integrated-bracelet"],
  },
  {
    slug: "understanding-automatic-movements",
    title: "Understanding automatic movements",
    section: "Mechanics",
    published: "2026-12-02",
    collection: "bloom",
    description:
      "How a rotor winds the mainspring, and how a balance and escapement meter its energy.",
    opening: "bench",
    cover: bloomPlate(
      "watchmaking",
      "Illustrative movement study with tweezers at the edge of the mechanism.",
    ),
    chapters: [
      {
        title: "Motion into a spring",
        paragraphs: [
          "Pick up an automatic watch and change its angle. Through a clear back you may see a weighted piece swing around its pivot. This is the rotor. Its weight is unevenly distributed, so a change in the position or motion of the watch can send it turning relative to the case.",
          "A winding mechanism couples that rotation to the mainspring, a long spring coiled inside a barrel. Winding stores energy in the spring. A watch can therefore go on running while it rests on a table. Once the stored energy runs down, the movement stops.",
        ],
      },
      {
        title: "Dividing the second",
        paragraphs: [
          "Follow the power out of the barrel and into the train of wheels. Their different sizes establish the relationships needed to display hours and minutes. Left to unwind freely, the spring would spend its energy too quickly to measure anything useful.",
          "In a conventional mechanical watch, a balance wheel and hairspring oscillate together. The escapement releases the gear train in small increments and gives the balance impulses to sustain its swing. The rotor can move irregularly while this regulating system keeps its own rhythm.",
        ],
        pull: "The rotor can move irregularly while this regulating system keeps its own rhythm.",
      },
      {
        title: "What the back reveals",
        paragraphs: [
          "Bloom pairs its automatic movement with an exhibition caseback. In the rear study, start with the broad curved weight in the foreground. Look beyond its edge for the smaller components underneath. The window shows parts of a mechanism stacked at different depths.",
          "On the other side of the watch, all that work appears as the position of a few hands and a date. Turning the watch over connects those two experiences. The rear illustration is a guide to the principle of automatic winding. It depicts no specified production calibre.",
        ],
        plate: bloomPlate(
          "caseback",
          "The curved rotor seen through an illustrative exhibition back.",
        ),
      },
    ],
    productId: "bloom-ivory",
    related: ["the-art-of-dial-finishing", "the-design-of-bloom"],
  },
  {
    slug: "the-integrated-bracelet",
    title: "The integrated bracelet",
    section: "Construction",
    published: "2026-12-02",
    collection: "bloom",
    description:
      "The first link carries the line of the case while allowing the steel bracelet to bend.",
    opening: "wide",
    cover: bloomPlate(
      "bracelet-detail",
      "A seam interrupts the satin grain between neighbouring steel links.",
    ),
    chapters: [
      {
        title: "Find the first joint",
        paragraphs: [
          "Follow the side of the Bloom case down towards six o’clock. For a short distance the eye reads a continuous outline. Then a dark seam crosses the steel. The surface on the far side belongs to the bracelet and can take a different angle from the case.",
          "That first transition is the defining piece of an integrated bracelet. Its width and shape answer the geometry of the watch head. The link has to look convincing when seen straight on and still make sense when it turns away. A front view gives only half the picture.",
        ],
      },
      {
        title: "Read the grain",
        paragraphs: [
          "In the close study, light travels differently across the large brushed faces and the narrow edges beside them. The faces spread the reflection into a soft band. A polished edge concentrates it into a bright line. A fraction of a turn can make that line disappear.",
          "Look along several links at once. Each face sits at a slightly different angle to the light, so a band of brightness can cross a seam and then break at the next one. The finish makes the articulation visible even when the bracelet is at rest.",
        ],
        plate: bloomPlate(
          "verdant.three-quarter",
          "Bloom Verdant on an angle, with the first links curving away from the case.",
        ),
      },
      {
        title: "From a line to a curve",
        paragraphs: [
          "A steel link holds its shape. The curve of a bracelet comes from many small changes of angle at its joints. Seen from the side, the first link starts the descent from the case and the following links continue around the bend.",
          "Return to the face of the watch and trace the outside edge again. It is easy to overlook those separate pieces when their widths line up. That is the pleasure of this construction. An outline the eye can follow without interruption is made from parts that need room to move.",
        ],
      },
    ],
    productId: "bloom-verdant",
    related: ["the-design-of-bloom", "understanding-automatic-movements"],
  },
  {
    slug: "reading-the-open-movement",
    title: "Reading the open movement",
    section: "Mechanics",
    published: "2026-12-03",
    collection: "aperture",
    opening: "wide",
    description:
      "What the hands, markers and bevelled bridges reveal in Aperture Nocturne’s openworked movement.",
    cover: {
      image: aperturePhoto("nocturne", "dial"),
      caption: "Bevelled edges on the violet bridges of Aperture Nocturne.",
    },
    chapters: [
      {
        title: "Reading across the gap",
        paragraphs: [
          "Start at an hour marker and follow the hand towards the centre. On Bloom, the dial gives that line a continuous ground. On Aperture, the line passes over open space, a metal edge and a wheel below. Applied markers establish a steady perimeter around a much more intricate interior.",
        ],
      },
      {
        title: "Following the light",
        paragraphs: [
          "At a shallow angle the bevel of a bridge takes a bright reflection while its broad face stays dark. On Nocturne, the violet finish separates that plane from the silver edges. Cobalt shifts the same balance towards blue, and Aurum softens it with neighbouring shades of gold.",
        ],
        plate: {
          image: aperturePhoto("aurum", "dial"),
          caption: "Champagne and gold in the Aurum study.",
        },
      },
      {
        title: "Turning the watch over",
        paragraphs: [
          "The exhibition back offers a different route into the mechanism. A curved rotor occupies part of the view. As it turns, the automatic winding system stores energy in the mainspring. At full wind Aperture has a 48-hour reserve.",
        ],
      },
    ],
    productId: "aperture-nocturne",
    related: ["understanding-automatic-movements", "the-art-of-dial-finishing"],
  },
];

export function articlePath(slug: string) {
  return "/journal/" + slug;
}
export function findArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}
