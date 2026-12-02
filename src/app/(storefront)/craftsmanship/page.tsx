import { productPath } from "@/features/catalogue/routes";
import type { Metadata } from "next";
import Link from "next/link";
import { contourCollection } from "@/data/catalogue";
import { contourStudies } from "@/data/craftsmanship";
import { CraftExplorer } from "@/components/craftsmanship/explorer";
export const metadata: Metadata = {
  title: "Craftsmanship — Valtier",
  description:
    "Explore the Contour dial, sapphire crystal, case, bracelet, crown and automatic movement through annotated photographic studies.",
};
export default function Craftsmanship() {
  const product = contourCollection.products[0]!;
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
        <p>Select a study, then a point on the photograph.</p>
      </div>
      <CraftExplorer studies={contourStudies(product)} />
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
