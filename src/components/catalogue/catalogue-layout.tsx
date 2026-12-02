import Link from "next/link";
import Image from "next/image";
import type { CatalogueProduct, WatchCollection } from "@/data/catalogue";
import { imageProps } from "@/components/storefront/media-image";
import { Discovery } from "./discovery";

function Breadcrumb({ collection }: { collection?: WatchCollection }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        <li>
          <Link href="/">Valtier</Link>
        </li>
        <li>
          {collection ? (
            <Link href="/timepieces">Timepieces</Link>
          ) : (
            <span aria-current="page">Timepieces</span>
          )}
        </li>
        {collection && <li aria-current="page">{collection.name}</li>}
      </ol>
    </nav>
  );
}
export function CatalogueLayout({
  products,
  featured,
}: {
  products: CatalogueProduct[];
  featured: WatchCollection;
}) {
  return (
    <main className="discovery-page" id="main-content" tabIndex={-1}>
      <div className="shop-frame">
        <Breadcrumb />
        <div className="catalogue-heading">
          <div>
            <h1>Timepieces</h1>
            <p>
              Explore the dials, materials and mechanical details of the Valtier collection.
            </p>
          </div>
          <Link className="collection-feature" href={`/collections/${featured.slug}`}>
            <Image
              {...imageProps(featured.feature, "(max-width: 42rem) 72px, 135px")}
              alt=""
            />
            <span>
              <strong>{featured.name}</strong>
              <span>Explore collection</span>
            </span>
          </Link>
        </div>
      </div>
      <Discovery products={products} />
    </main>
  );
}
export function CollectionLayout({ collection }: { collection: WatchCollection }) {
  return (
    <main className="discovery-page" id="main-content" tabIndex={-1}>
      <div className="shop-frame">
        <Breadcrumb collection={collection} />
      </div>
      <div className="collection-cover">
        <div className="collection-cover-copy">
          <p className="shop-kicker">The collection</p>
          <h1>{collection.name}</h1>
          <p>{collection.description}</p>
          <ul aria-label="Collection specifications">
            {collection.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>
        <div className="collection-cover-photo">
          <Image
            {...imageProps(collection.image, "(max-width: 42rem) 100vw, 50vw")}
            alt={collection.image.alt}
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </div>
      <Discovery products={collection.products} />
    </main>
  );
}
