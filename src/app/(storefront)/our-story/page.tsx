import { pageMetadata } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";
import { JournalPhoto } from "@/components/editorial/publication";
import { bloomSidePhoto, collectionImage } from "@/data/media";
import { aperturePhoto } from "@/data/aperture";
export const metadata: Metadata = pageMetadata(
  "/our-story",
  "Our Story — Valtier",
  "The design philosophy behind Valtier, a fictional watch brand, and the different ways Bloom and Aperture reveal a mechanical watch.",
  bloomSidePhoto,
);
export default function OurStory() {
  return (
    <main id="main-content" tabIndex={-1} className="editorial field-letter">
      <header className="letter-cover ed-frame">
        <div>
          <p className="shop-kicker">Our Story</p>
          <h1>A continuous line</h1>
          <p>
            Valtier is a watch brand built around a design question. What should a mechanical
            watch reveal at a glance?
          </p>
        </div>
        <figure>
          <JournalPhoto image={bloomSidePhoto} sizes="(max-width:45rem) 95vw, 53vw" lead />
          <figcaption>Bloom, in profile.</figcaption>
        </figure>
      </header>
      <section className="story-principle ed-frame" aria-labelledby="design-principle">
        <h2 id="design-principle">Clarity at a glance</h2>
        <p>
          The hands and hour markers give the eye its first points of reference. Beyond them,
          the balance of brushed and polished surfaces gives the watch its shape in changing
          light. Bloom and Aperture use that balance to draw attention to different parts of
          the watch.
        </p>
      </section>
      <div className="story-collections ed-frame">
        <section className="story-collection" aria-labelledby="story-bloom">
          <figure>
            <JournalPhoto
              image={collectionImage("bloom", "bracelet-detail")}
              sizes="(max-width:45rem) 92vw, 48vw"
            />
            <figcaption>The brushed grain across Bloom’s steel links.</figcaption>
          </figure>
          <h2 id="story-bloom">Bloom</h2>
          <p>
            The shoulders of the 39 mm steel case turn into the first bracelet links. A brushed
            face softens the reflection, while a polished edge carries light from the case to
            the bracelet. All six dials share that outline.
          </p>
          <Link className="editorial-action" href="/journal/the-design-of-bloom">
            Read the design of Bloom
          </Link>
        </section>
        <section className="story-collection" aria-labelledby="story-aperture">
          <figure>
            <JournalPhoto
              image={aperturePhoto("nocturne", "dial")}
              sizes="(max-width:45rem) 92vw, 42vw"
            />
            <figcaption>Aperture Nocturne, bridge detail.</figcaption>
          </figure>
          <h2 id="story-aperture">Aperture</h2>
          <p>
            Openwork puts the movement in view beneath the hands. Hour markers still define the
            perimeter, while bevelled bridges catch the light across the interior. Turn the
            watch over and the exhibition back reveals the winding weight.
          </p>
          <Link className="editorial-action" href="/journal/reading-the-open-movement">
            Read about Aperture’s movement
          </Link>
        </section>
      </div>
    </main>
  );
}
