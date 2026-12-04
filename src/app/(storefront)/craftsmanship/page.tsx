import { pageMetadata } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";
import { bloomCollection } from "@/data/catalogue";
import { apertureCollection } from "@/data/aperture";
import { apertureStudies, bloomStudies } from "@/data/craftsmanship";
import { findArticle, articlePath } from "@/data/journal/articles";
import { CraftExplorer } from "@/components/craftsmanship/explorer";
export const metadata: Metadata = pageMetadata(
  "/craftsmanship",
  "Craftsmanship — Valtier",
  "Study the construction of Bloom and Aperture through close photographic views of their dials, cases and automatic movements.",
  bloomCollection.products[0]!.views.Dial,
);
export default async function Craftsmanship({
  searchParams,
}: {
  searchParams: Promise<{ collection?: string }>;
}) {
  const aperture = (await searchParams).collection === "aperture";
  const product = bloomCollection.products[0]!;
  const topics = {
    Dial: "the-art-of-dial-finishing",
    Crystal: "the-art-of-dial-finishing",
    Case: "the-design-of-bloom",
    Bracelet: "the-integrated-bracelet",
    Crown: "the-design-of-bloom",
    Movement: "understanding-automatic-movements",
  };
  const readings = Object.fromEntries(
    Object.entries(topics).map(([topic, slug]) => [
      topic,
      { title: findArticle(slug)!.title, href: articlePath(slug) },
    ]),
  );
  return (
    <main className="craft-page product-frame" id="main-content" tabIndex={-1}>
      <nav className="crumbs" aria-label="Breadcrumb">
        <ol>
          <li>
            <Link href="/">Valtier</Link>
          </li>
          <li aria-current="page">Craftsmanship</li>
        </ol>
      </nav>
      <div className="study-heading">
        <div>
          <h1>Anatomy of {aperture ? "Aperture" : "Bloom"}</h1>
          <p>
            {aperture
              ? "Follow the openworked movement from its bridges to the winding weight on the reverse."
              : "Look closely at the dial, steel case and bracelet, then turn the watch over to study its movement."}
          </p>
        </div>
        <nav aria-label="Collection studies" className="collection-switch">
          <Link aria-current={!aperture ? "page" : undefined} href="/craftsmanship">
            Bloom studies
          </Link>
          <Link
            aria-current={aperture ? "page" : undefined}
            href="/craftsmanship?collection=aperture"
          >
            Aperture studies
          </Link>
        </nav>
      </div>
      <section aria-labelledby="photo-studies">
        <h2 className="sr-only" id="photo-studies">
          Photographic studies
        </h2>
        <CraftExplorer
          studies={
            aperture ? apertureStudies(apertureCollection.products[4]!) : bloomStudies(product)
          }
          readings={
            aperture
              ? {
                  Bridges: {
                    title: "Reading the open movement",
                    href: "/journal/reading-the-open-movement",
                  },
                  Rotor: {
                    title: "Understanding automatic movements",
                    href: articlePath("understanding-automatic-movements"),
                  },
                }
              : readings
          }
        />
      </section>
    </main>
  );
}
