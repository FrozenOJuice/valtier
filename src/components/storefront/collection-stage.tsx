import type { WatchCollection } from "@/data/catalogue";
import { AssetImage } from "@/components/storefront/media-image";
import { ProductCard } from "@/components/catalogue/product-card";
import Link from "next/link";
import { Bloom } from "./bloom";
import { Aperture } from "./aperture";
export function CollectionStage({
  collection: c,
  heading: Heading = "h1",
  showPrices = true,
}: {
  collection: WatchCollection;
  heading?: "h1" | "h2";
  showPrices?: boolean;
}) {
  const tones = ["#deddd5", "#bacafa", "#bddbd2", "#ead6a4", "#efc9d1", "#d9bacd"];
  return c.presentation === "shutters" ? (
    <Aperture products={c.products} heading={Heading} showPrice={showPrices} />
  ) : c.presentation === "radial" ? (
    <Bloom
      heading={Heading}
      finishes={c.products.map((p, i) => ({
        id: p.id,
        name: p.dial,
        tone: p.colour,
        price: showPrices ? p.price : undefined,
        field: tones[i] ?? "#ddd",
        image: p.views.Front,
      }))}
    />
  ) : (
    <section className="collection-folio standard-edition">
      <header className="folio-mast">
        <Heading>{c.name}</Heading>
      </header>
      <div className="standard-intro">
        <AssetImage asset={c.image} sizes="(max-width:640px) 95vw, 52vw" loading="eager" />
        <div>
          <h2>{c.tagline}</h2>
          <p>{c.description}</p>
          <p>{c.facts.join(" · ")}</p>
          <Link href={"/timepieces?collection=" + c.slug}>Browse {c.name} watches</Link>
        </div>
      </div>
      <div className="catalogue-grid">
        {c.products.map((p) => (
          <ProductCard key={p.id} product={p} showPrice={showPrices} />
        ))}
      </div>
    </section>
  );
}
