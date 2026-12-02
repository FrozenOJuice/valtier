import { pageMetadata, siteOrigin } from "@/lib/site";
import Link from "next/link";
import type { Metadata } from "next";
import { Campaign } from "@/components/storefront/campaign";
import { AssetImage } from "@/components/storefront/media-image";
import { ProductCard } from "@/components/catalogue/product-card";
import { collectionImage } from "@/data/media";
import { articles, articlePath } from "@/data/journal/articles";
import { contourCollection } from "@/data/catalogue";

const description =
  "Explore Contour, a 39 mm automatic watch in four textured dials, from Valtier, a fictional contemporary watchmaker.";
export const metadata: Metadata = pageMetadata(
  "/",
  "Valtier — Contour Automatic Watches",
  description,
  collectionImage("contour", "hero-desktop"),
);
export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      {siteOrigin && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Valtier",
              url: siteOrigin.href,
              description,
              inLanguage: "en-CA",
            }).replace(/</g, "\\u003c"),
          }}
        />
      )}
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
            <br />
            <Link className="underlink" href="/timepieces">
              View all timepieces
            </Link>
          </p>
        </div>
        <div className="finish-grid">
          {contourCollection.products.map((product) => (
            <ProductCard key={product.id} product={product} />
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
          <h2 id="craft-title">Steel, in detail.</h2>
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
          <Link className="underlink" href="/craftsmanship">
            Explore the construction
          </Link>
        </div>
      </section>
      <section
        id="journal"
        tabIndex={-1}
        aria-labelledby="journal-title"
        className="journal-section shop-frame"
      >
        <div className="journal-heading">
          <p className="shop-kicker">Journal</p>
          <h2 id="journal-title">Material studies</h2>
          <Link className="underlink" href="/journal">
            Visit the Journal
          </Link>
        </div>
        <ul className="essay-index">
          {articles.slice(1, 4).map((item) => (
            <li key={item.slug}>
              <Link href={articlePath(item.slug)}>
                <AssetImage
                  asset={item.thumbnail ?? item.cover.image}
                  sizes="(max-width: 42rem) 76px, 128px"
                />
                <h3>{item.title}</h3>
                <span aria-hidden="true">↗</span>
              </Link>
            </li>
          ))}
        </ul>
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
          <Link className="underlink" href="/our-story">
            Read our story
          </Link>
        </div>
      </section>
    </main>
  );
}
