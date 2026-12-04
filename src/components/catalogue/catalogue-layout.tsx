import type { CatalogueProduct } from "@/data/catalogue";
import { Discovery } from "./discovery";

export function CatalogueLayout({ products }: { products: CatalogueProduct[] }) {
  return (
    <main className="discovery-page" id="main-content" tabIndex={-1}>
      <header className="shop-frame catalogue-heading">
        <h1>Watches</h1>
      </header>
      <Discovery products={products} />
    </main>
  );
}
