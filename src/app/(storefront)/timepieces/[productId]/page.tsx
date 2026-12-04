import { FinishLink, WatchesReturn } from "@/components/catalogue/return-link";
import { pageMetadata } from "@/lib/site";
import { productPath } from "@/features/catalogue/routes";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { catalogueProducts, collections } from "@/data/catalogue";
import { ProductGallery } from "@/components/product/gallery";
import { Purchase } from "@/components/product/purchase";
import { ProductCard } from "@/components/catalogue/product-card";

type Props = { params: Promise<{ productId: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return catalogueProducts.map((p) => ({ productId: p.id }));
}
async function resolveProduct({ params }: Props) {
  const { productId } = await params;
  return catalogueProducts.find((p) => p.id === productId) ?? notFound();
}
export async function generateMetadata(props: Props): Promise<Metadata> {
  const product = await resolveProduct(props);
  const metadata = pageMetadata(
    productPath(product.id),
    product.name + " — Valtier",
    "Fictional portfolio timepiece. " + product.description,
    product.views.Front.dialTreatment ? undefined : product.views.Front,
  );
  return product.archived ? { ...metadata, robots: { index: false, follow: true } } : metadata;
}
export default async function ProductPage(props: Props) {
  const product = await resolveProduct(props);
  const collection = collections.find((c) => c.slug === product.collectionSlug)!;
  const related = collection.products.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <main id="main-content" tabIndex={-1} className="product-page">
      <div className="product-frame">
        <nav aria-label="Breadcrumb" className="crumbs">
          <ol>
            <li>
              <WatchesReturn />
            </li>
            <li>
              <Link href={"/collections/" + collection.slug}>{collection.name}</Link>
            </li>
            <li aria-current="page">{product.name}</li>
          </ol>
        </nav>
        <div className="product-lead">
          <div className="product-identity">
            <h1>
              <span>{collection.name} </span>
              {product.dial}
            </h1>
            <a className="pdp-section-link" href="#specifications">
              Technical specifications
            </a>
          </div>
          <ProductGallery key={product.id} product={product} />
          <div className="product-intro">
            <div className="dial-choice">
              <p>{collection.finishLabel ?? "Finish"}</p>
              <nav aria-label={collection.finishLabel ?? "Finish"} className="finish-picker">
                {(product.archived
                  ? [...collection.products, product]
                  : collection.products
                ).map((p) => (
                  <FinishLink key={p.id} id={p.id} name={p.name} current={p.id === product.id}>
                    <span aria-hidden="true" style={{ backgroundColor: p.colour }} />
                    {p.dial}
                  </FinishLink>
                ))}
              </nav>
            </div>
            <p className="pdp-price">{product.price}</p>
            <Purchase
              key={product.id}
              id={product.id}
              name={product.name}
              price={product.price}
            />
          </div>
        </div>
      </div>
      <section
        id="specifications"
        className="product-frame pdp-specs"
        aria-labelledby="specifications-title"
        tabIndex={-1}
      >
        <div>
          <h2 id="specifications-title">Technical specifications</h2>
          <p className="pdp-description">{product.description}</p>
          {collection.constructionHref && (
            <Link className="pdp-section-link" href={collection.constructionHref}>
              Inspect craftsmanship
            </Link>
          )}
        </div>
        <dl>
          <div>
            <dt>Reference number</dt>
            <dd>{product.reference}</dd>
          </div>
          {Object.entries(product.specifications).map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>
      {related.length > 0 && (
        <section className="product-frame related-section">
          <div className="related-heading">
            <h2>Related timepieces</h2>
          </div>
          <div className="related-grid">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} frontOnly />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
