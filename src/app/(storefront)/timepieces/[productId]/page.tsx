import { productPath } from "@/features/catalogue/routes";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { catalogueProducts, collections } from "@/data/catalogue";
import { ProductGallery } from "@/components/product/gallery";
import { Purchase } from "@/components/product/purchase";
import { ProductCard } from "@/components/catalogue/product-card";
import { CraftExplorer } from "@/components/craftsmanship/explorer";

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
  return {
    title: product.name + " — Valtier",
    description: product.description,
    openGraph: {
      title: product.name + " — Valtier",
      description: product.description,
      type: "website",
    },
  };
}
export default async function ProductPage(props: Props) {
  const product = await resolveProduct(props);
  const collection = collections.find((c) => c.products.some((p) => p.id === product.id))!;
  const related = collection.products.filter((p) => p.id !== product.id).slice(0, 3);
  const studies = collection.studies?.(product);
  return (
    <main id="main-content" tabIndex={-1} className="product-page">
      <div className="product-frame">
        <nav aria-label="Breadcrumb" className="crumbs">
          <ol>
            <li>
              <Link href="/timepieces">Timepieces</Link>
            </li>
            <li>
              <Link href={"/collections/" + collection.slug}>{collection.name}</Link>
            </li>
            <li aria-current="page">{product.dial}</li>
          </ol>
        </nav>
        <div className="product-lead">
          <div className="product-identity">
            <p className="shop-kicker">Ref. {product.reference}</p>
            <h1>{product.name}</h1>
            <p className="pdp-price">{product.price}</p>
          </div>
          <ProductGallery key={product.id} product={product} />
          <div className="product-intro">
            <div className="dial-choice">
              <p>Dial colour</p>
              <nav aria-label="Dial colour" className="finish-picker">
                {collection.products.map((p) => (
                  <Link
                    key={p.id}
                    href={productPath(p.id)}
                    scroll={false}
                    aria-current={p.id === product.id ? "page" : undefined}
                    aria-label={p.name}
                    title={p.dial}
                  >
                    <span style={{ backgroundColor: p.colour }} />
                    {p.dial}
                  </Link>
                ))}
              </nav>
            </div>
            <Purchase
              key={product.id}
              id={product.id}
              name={product.name}
              price={product.price}
            />
            <p className="pdp-description">{product.description}</p>
            <div className="intro-links">
              <a href="#specifications">Technical specifications</a>
              {studies && <a href="#construction">Explore craftsmanship</a>}
            </div>
          </div>
        </div>
      </div>
      <section id="specifications" className="product-frame pdp-specs">
        <div>
          <p className="shop-kicker">{product.reference}</p>
          <h2>Technical specifications</h2>
        </div>
        <dl>
          {Object.entries(product.specifications).map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>
      {studies && (
        <section id="construction" className="pdp-craft">
          <div className="product-frame">
            <p className="shop-kicker">Craftsmanship</p>
            <div className="study-heading">
              <h2>Anatomy of {collection.name}</h2>
              <p>Select a study, then a point on the photograph.</p>
            </div>
            <CraftExplorer key={product.id} studies={studies} />
          </div>
        </section>
      )}
      {related.length > 0 && (
        <section className="product-frame related-section">
          <div className="related-heading">
            <h2>Related timepieces</h2>
            <Link className="underlink" href={"/collections/" + collection.slug}>
              View collection
            </Link>
          </div>
          <div className="related-grid">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
