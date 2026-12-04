import { notFound } from "next/navigation";
import Link from "next/link";
import { collections } from "@/data/catalogue";
import { pageMetadata } from "@/lib/site";
import { CollectionStage } from "@/components/storefront/collection-stage";
import "../../bloom.css";
import "../../collections.css";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return collections.map(({ slug }) => ({ slug }));
}
async function resolve({ params }: Props) {
  const { slug } = await params;
  return collections.find((c) => c.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const c = await resolve(props);
  return pageMetadata(
    "/collections/" + c.slug,
    c.name + " collection — Valtier",
    c.description,
    c.image,
  );
}
export default async function Collection(props: Props) {
  const c = await resolve(props);
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className={
        "collection-exhibition-page " +
        (c.presentation === "radial" ? "bloom-home" : "ap-gallery")
      }
    >
      <nav className="collection-crumb" aria-label="Breadcrumb">
        <Link href="/timepieces">Watches</Link> / <span aria-current="page">{c.name}</span>
        <Link className="collection-browse" href="/timepieces">
          Browse all watches
        </Link>
      </nav>
      <CollectionStage collection={c} />
      <section className="collection-register" aria-labelledby="collection-register-title">
        <div className="shop-frame">
          <h2 id="collection-register-title">The {c.name} collection</h2>
          <p>{c.description}</p>
          <ul className="collection-facts">
            {c.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
          <div className="collection-register-actions">
            <Link className="button button-solid" href={"/timepieces?collection=" + c.slug}>
              Shop {c.name} watches
            </Link>
            {c.constructionHref && (
              <Link className="editorial-action" href={c.constructionHref}>
                {c.name} craftsmanship
              </Link>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
