import { pageMetadata } from "@/lib/site";
import { getImageProps } from "next/image";
import { imageProps } from "@/components/storefront/media-image";
import type { Metadata } from "next";
import Link from "next/link";
import { JournalPhoto } from "@/components/editorial/publication";
import { collectionImage } from "@/data/media";
export const metadata: Metadata = pageMetadata(
  "/our-story",
  "Our Story — Valtier",
  "The design philosophy behind Valtier and Contour, a fictional mechanical watch shaped by the demands of everyday reading and wear.",
  collectionImage("contour", "hero-desktop"),
);
export default function OurStory() {
  const cover = getImageProps({
    ...imageProps(collectionImage("contour", "hero-desktop"), "100vw"),
    loading: "eager",
    fetchPriority: "high",
  }).props;
  const phone = getImageProps(
    imageProps(collectionImage("contour", "ivory.front"), "100vw"),
  ).props;
  return (
    <main id="main-content" tabIndex={-1} className="editorial story-page">
      <header className="story-cover">
        <picture>
          <source
            media="(max-width:45rem)"
            sizes="100vw"
            srcSet={phone.srcSet}
            width={phone.width}
            height={phone.height}
          />
          <img
            {...cover}
            alt="Contour Ivory with a textured dial and steel case in warm studio light."
          />
        </picture>
        <div className="story-cover-type">
          <p className="shop-kicker">Our Story</p>
          <h1>
            A watch for
            <br />
            <em>
              ordinary
              <br className="cover-break" /> hours.
            </em>
          </h1>
        </div>
      </header>
      <section className="story-letter ed-frame">
        <h2>Why a watch?</h2>
        <div>
          <p className="letter-lead">
            There is a particular economy to a glance at the wrist. Two hands give the time.
            The day carries on.
          </p>
          <p>
            Valtier began as a fictional design study around that small gesture. How much shape
            does a watch need to be recognisable across a room? How much detail can it hold
            before the time becomes difficult to read? Contour, our first collection, grew out
            of those two questions.
          </p>
        </div>
      </section>
      <section className="story-material">
        <div className="ed-frame story-spread">
          <figure>
            <JournalPhoto
              image={collectionImage("contour", "midnight.three-quarter")}
              sizes="(max-width:45rem) 90vw, 530px"
            />
            <figcaption>
              Contour Midnight, with the first link turned away from the case.
            </figcaption>
          </figure>
          <div>
            <h2>
              Where the case
              <br />
              becomes a bracelet
            </h2>
            <p>
              Contour began with an outline. At 39 mm, the steel case leaves enough room around
              the dial for its shoulders to turn inwards. The bracelet takes up that width in
              its first link. Follow the edge and a single line describes two parts with quite
              different jobs.
            </p>
            <p>
              Surface gives that line definition. Broad brushed faces soften a reflection.
              Narrow polished edges catch it. Across the four dial colours, the case and
              bracelet hold their shape while the centre of the watch changes character.
            </p>
            <Link className="ed-link" href="/journal/the-design-of-contour">
              Read the design of Contour <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
      <section className="ed-frame story-ending">
        <div>
          <h2>Two views of time</h2>
          <p>
            On the front, a sapphire crystal leaves the hands and date in plain view. Turn the
            watch over and the exhibition back offers a different kind of reading. The curved
            weight of an automatic movement makes the connection between wearing a watch and
            winding it visible.
          </p>
          <p>
            That is the kind of craftsmanship that interests us at Valtier. Even a detail that
            usually stays out of sight can explain something about the object as a whole.
          </p>
          <Link className="ed-link" href="/craftsmanship">
            Explore craftsmanship <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <figure>
          <JournalPhoto
            image={collectionImage("contour", "still-life")}
            sizes="(max-width:45rem) 84vw, 373px"
          />
          <figcaption>Contour Verdant at rest.</figcaption>
        </figure>
      </section>
      <div className="story-signoff ed-frame">
        <Link href="/collections/contour">
          Discover the Contour collection <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </main>
  );
}
