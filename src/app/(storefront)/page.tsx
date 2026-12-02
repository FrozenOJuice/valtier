import type { Metadata } from "next";
import { Campaign } from "@/components/storefront/campaign";
import { AssetImage } from "@/components/storefront/media-image";
import { FinishButton, SaveButton } from "@/components/storefront/controls";
import { contourFinishes, collectionImage } from "@/data/media";
import { contourPrice } from "@/data/contour";

const description =
  "Explore Contour, a 39 mm automatic watch in four textured dials, from Valtier, a fictional contemporary watchmaker.";
export const metadata: Metadata = {
  title: "Valtier — Contour Automatic Watches",
  description,
  openGraph: {
    title: "Valtier — The Contour Collection",
    description,
    type: "website",
    siteName: "Valtier",
    locale: "en_CA",
  },
};
const journal = [
  {
    id: "portrait",
    title: "Ivory in afternoon light",
    text: "Afternoon light draws the pale dial out from a dark sleeve.",
  },
  {
    id: "on-wrist",
    title: "Midnight against wool",
    text: "A deep blue dial sets the cool edge of steel against a soft knit cuff.",
  },
  {
    id: "still-life",
    title: "Verdant at rest",
    text: "Forest green, worn leather and the long shadows of the terrace.",
  },
];
export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <Campaign />
      <dl className="technical-strip shop-frame" aria-label="Contour specifications">
        {[
          ["Diameter", "39 mm"],
          ["Case material", "Stainless steel"],
          ["Movement", "Automatic"],
          ["Water resistance", "100 m"],
        ].map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <section
        id="timepieces"
        tabIndex={-1}
        aria-labelledby="collection-title"
        className="collection-section shop-frame"
      >
        <div className="collection-heading">
          <div>
            <p className="shop-kicker">Timepieces</p>
            <h2 id="collection-title">
              Four dials. <em>One Contour.</em>
            </h2>
          </div>
          <p>
            One integrated silhouette, expressed in ivory, deep blue, graphite and forest
            green.
          </p>
        </div>
        <div className="finish-grid">
          {contourFinishes.map((finish) => (
            <article key={finish.id} className="finish-item">
              <FinishButton id={finish.id}>
                <span className="finish-photo">
                  <AssetImage
                    asset={finish.views.Front}
                    sizes="(max-width: 42rem) 46vw, 23vw"
                  />
                </span>
                <span className="finish-name">Contour {finish.name}</span>
                <span className="finish-price">CAD {contourPrice}</span>
              </FinishButton>
              <SaveButton id={finish.id} name={finish.name} />
            </article>
          ))}
        </div>
      </section>
      <section
        id="craftsmanship"
        tabIndex={-1}
        aria-labelledby="craft-title"
        className="craft-section"
      >
        <div className="craft-photo">
          <AssetImage
            asset={collectionImage("contour", "graphite.three-quarter")}
            sizes="(max-width: 42rem) 100vw, 50vw"
          />
        </div>
        <div className="craft-copy">
          <p className="shop-kicker">
            <span />
            Craftsmanship
          </p>
          <h2 id="craft-title">
            Steel, <em>in detail.</em>
          </h2>
          <p>
            Light travels from the brushed face of each link to the polished edge of the case.
            The integrated bracelet carries that line around the wrist.
          </p>
          <details>
            <summary>Case &amp; bracelet</summary>
            <p>
              A 39 mm steel case flows into a bracelet of articulated links. The narrow
              polished edges pick out the shape of each brushed surface.
            </p>
            <AssetImage
              asset={collectionImage("contour", "bracelet-detail")}
              sizes="(max-width: 42rem) 80vw, 300px"
            />
          </details>
          <details>
            <summary>Dial &amp; crystal</summary>
            <p>
              Under the sapphire crystal, applied markers stand above the textured dial. A date
              window sits at three o’clock.
            </p>
            <AssetImage
              asset={collectionImage("contour", "ivory.dial-macro")}
              sizes="(max-width: 42rem) 80vw, 300px"
            />
          </details>
        </div>
      </section>
      <section
        id="journal"
        tabIndex={-1}
        aria-labelledby="journal-title"
        className="journal-section shop-frame"
      >
        <p className="shop-kicker">Journal</p>
        <h2 id="journal-title">
          Notes on <em>wearing time.</em>
        </h2>
        <div className="journal-images">
          {journal.map((item) => (
            <figure key={item.id}>
              <AssetImage
                asset={collectionImage("contour", item.id)}
                sizes="(max-width: 42rem) 87vw, (max-width: 68rem) 29vw, 375px"
              />
              <figcaption>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section
        id="our-story"
        tabIndex={-1}
        aria-labelledby="story-title"
        className="story-section"
      >
        <div className="shop-frame">
          <p className="shop-kicker">Our Story</p>
          <h2 id="story-title">
            Time, <em>refined.</em>
          </h2>
          <p>
            Valtier began as a design study in the everyday mechanical watch. A clear dial, a
            measured proportion and a bracelet that follows the wrist give Contour its
            character.
          </p>
        </div>
      </section>
    </main>
  );
}
