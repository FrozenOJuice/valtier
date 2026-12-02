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
const contourPlate = (id: string, caption: string): Plate => ({
  image: collectionImage("contour", id),
  caption,
});

export const articles: Article[] = [
  {
    slug: "the-design-of-contour",
    title: "The design of Contour",
    section: "Design",
    published: "2026-12-02",
    collection: "contour",
    description:
      "Follow the outline of the first Valtier watch, from the circle of its dial to the bend of its first link.",
    opening: "portrait",
    cover: contourPlate(
      "graphite.three-quarter",
      "Contour Graphite. Seen on an angle, the round bezel sits inside a broad shoulder of steel.",
    ),
    chapters: [
      {
        title: "Begin with the outline",
        paragraphs: [
          "Cover the dial in a front view of Contour and the watch still has a recognisable shape. Two shoulders run in towards the first bracelet links. A little steel remains visible on either side of the circle. That space gives the dial a frame and gives the bracelet a place to begin.",
          "Valtier began with a design study for an everyday mechanical watch. Contour takes its name from the part you can trace with a pencil in a single pass. The 39 mm diameter fixes one measurement. The way the sides slope away from that circle decides how much of the watch you actually see.",
        ],
      },
      {
        title: "A tool for reading",
        paragraphs: [
          "Inside the bezel there are two jobs to do at a glance. The hands need to stand clear of the textured ground, and the hour markers need to tell you where their tips are pointing. The polished edges of the applied indices pick up light even as the field around them changes tone.",
          "The date takes the place of a marker at three o’clock. Its small rectangular frame answers the straight sides of the other indices. Look across from nine to three and the crown, date and centre of the hands fall along the same axis.",
        ],
        plate: contourPlate(
          "crown-detail",
          "The crown and framed date share the three o’clock axis on the Ivory study.",
        ),
      },
      {
        title: "Keep one thing constant",
        paragraphs: [
          "Ivory, Midnight, Graphite and Verdant share the same case. Putting two finishes side by side makes the effect of colour unusually easy to see. Graphite carries the tone of the steel into the centre of the watch. Ivory puts a bright field between the same markers.",
          "Try the comparison twice. Look first at the whole watch, then at the little triangle of space between a hand, an index and the bezel. The first view gives the silhouette. The second shows how many decisions it takes to leave that space clear.",
        ],
      },
    ],
    productId: "contour-graphite",
    related: ["the-integrated-bracelet", "the-art-of-dial-finishing"],
  },
  {
    slug: "the-art-of-dial-finishing",
    title: "The art of dial finishing",
    section: "Surface",
    published: "2026-12-02",
    collection: "contour",
    description:
      "Ivory and Midnight share a pattern. Side by side, they show how colour, relief and polished indices change the reading of a dial.",
    opening: "pair",
    cover: contourPlate(
      "ivory.dial-macro",
      "Ivory brings out the small shadows between the raised marks.",
    ),
    companion: contourPlate(
      "midnight.dial-macro",
      "Midnight catches pale highlights on the same textured field.",
    ),
    chapters: [
      {
        title: "Look between the markers",
        paragraphs: [
          "Start in the open patch of dial below the wordmark. At a distance it reads as one colour. Come closer and the field breaks into rows of small highlights, with a narrow shadow beside each one. Those light and dark edges make the surface legible even in a still photograph.",
          "Consider a stamped dial. A die presses relief into the blank. Plating or another colour treatment can follow, changing the way the raised surfaces reflect light. Texture and colour can therefore be designed separately. The paired Contour studies let you examine the effect of changing the colour while keeping the relief.",
          "Finishing a dial involves deciding what the light should pick out first. A broad, even reflection can obscure a hand. A very active ground can do the same by filling every gap with detail. For Contour the pattern is fine enough to read as a field when the whole watch is in view.",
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
        title: "Read the pair again",
        paragraphs: [
          "On Ivory, the shadow along an index can be easier to follow than its bright top. On Midnight the bright face of the same marker stands well clear of the blue. The contrast changes again where a hand passes directly over an index.",
          "Move from the close studies back to the front views. The dial occupies just part of the image now, and much of the texture disappears. The hour markers are still easy to find. That change of scale is a useful test of what the finish contributes to the watch.",
        ],
      },
    ],
    productId: "contour-midnight",
    related: ["the-design-of-contour", "the-integrated-bracelet"],
  },
  {
    slug: "understanding-automatic-movements",
    title: "Understanding automatic movements",
    section: "Mechanics",
    published: "2026-12-02",
    collection: "contour",
    description:
      "Trace the route from a moving rotor to a measured second, and learn what to look for through an exhibition back.",
    opening: "bench",
    cover: contourPlate(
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
          "Contour pairs its automatic movement with an exhibition caseback. In the rear study, start with the broad curved weight in the foreground. Look beyond its edge for the smaller components underneath. The window shows parts of a mechanism stacked at different depths.",
          "On the other side of the watch, all that work appears as the position of a few hands and a date. Turning the watch over connects those two experiences. The rear illustration is a guide to the principle of automatic winding. It depicts no specified production calibre.",
        ],
        plate: contourPlate(
          "caseback",
          "The curved rotor seen through an illustrative exhibition back.",
        ),
      },
    ],
    productId: "contour-ivory",
    related: ["the-art-of-dial-finishing", "the-design-of-contour"],
  },
  {
    slug: "the-integrated-bracelet",
    title: "The integrated bracelet",
    section: "Construction",
    published: "2026-12-02",
    collection: "contour",
    description:
      "The first link has two jobs. It carries the line of the case and begins the curve that lets a steel bracelet move.",
    opening: "wide",
    thumbnail: collectionImage("contour", "bracelet-detail"),
    cover: contourPlate(
      "verdant.three-quarter",
      "Contour Verdant on an angle, with the first links curving away from the case.",
    ),
    chapters: [
      {
        title: "Find the first joint",
        paragraphs: [
          "Follow the side of the Contour case down towards six o’clock. For a short distance the eye reads a continuous outline. Then a dark seam crosses the steel. The surface on the far side belongs to the bracelet and can take a different angle from the case.",
          "That first transition is the defining piece of an integrated bracelet. Its width and shape answer the geometry of the watch head. The link has to look convincing when seen straight on and still make sense when it turns away. A front view gives only half the picture.",
        ],
      },
      {
        title: "Read the grain",
        paragraphs: [
          "In the close study, light travels differently across the large brushed faces and the narrow edges beside them. The faces spread the reflection into a soft band. A polished edge concentrates it into a bright line. A fraction of a turn can make that line disappear.",
          "Look along several links at once. Each face sits at a slightly different angle to the light, so a band of brightness can cross a seam and then break at the next one. The finish makes the articulation visible even when the bracelet is at rest.",
        ],
        plate: contourPlate(
          "bracelet-detail",
          "A seam interrupts the satin grain between neighbouring steel links.",
        ),
      },
      {
        title: "From a line to a curve",
        paragraphs: [
          "A steel link holds its shape. The curve of a bracelet comes from many small changes of angle at its joints. Seen from the side, the first link starts the descent from the case and the following links continue around the bend.",
          "Return to the face of the watch and trace the outside edge again. It is easy to overlook those separate pieces when their widths line up. That is the pleasure of this construction. A contour the eye can follow without interruption is made from parts that need room to move.",
        ],
      },
    ],
    productId: "contour-verdant",
    related: ["the-design-of-contour", "understanding-automatic-movements"],
  },
];

export function articlePath(slug: string) {
  return "/journal/" + slug;
}
export function findArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}
