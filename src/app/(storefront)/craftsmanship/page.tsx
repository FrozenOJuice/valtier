import { pageMetadata } from "@/lib/site";
import { productPath } from "@/features/catalogue/routes";
import type { Metadata } from "next";
import Link from "next/link";
import { contourCollection } from "@/data/catalogue";
import { contourStudies } from "@/data/craftsmanship";
import { findArticle, articlePath } from "@/data/journal/articles";
import { CraftExplorer } from "@/components/craftsmanship/explorer";
export const metadata: Metadata = pageMetadata(
  "/craftsmanship",
  "Craftsmanship — Valtier",
  "Explore the Contour dial, sapphire crystal, case, bracelet, crown and automatic movement through annotated photographic studies.",
  contourCollection.products[0]!.views.Dial,
);
export default function Craftsmanship() {
  const product = contourCollection.products[0]!;
  const topics = {
    Dial: "the-art-of-dial-finishing",
    Crystal: "the-art-of-dial-finishing",
    Case: "the-design-of-contour",
    Bracelet: "the-integrated-bracelet",
    Crown: "the-design-of-contour",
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
      <p className="shop-kicker">Craftsmanship</p>
      <div className="study-heading">
        <h1>Anatomy of Contour</h1>
        <p>
          Inspect six parts of the watch. Choose a study, then a numbered detail to see what it
          does.
        </p>
      </div>
      <section aria-labelledby="photo-studies">
        <h2 className="sr-only" id="photo-studies">
          Photographic studies
        </h2>
        <CraftExplorer lead studies={contourStudies(product)} readings={readings} />
      </section>
      <div className="craft-return">
        <Link className="underlink" href={productPath(product.id)}>
          Discover Contour Ivory
        </Link>
        <Link className="underlink" href="/collections/contour">
          Explore the collection
        </Link>
      </div>
    </main>
  );
}
