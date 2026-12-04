import { pageMetadata, siteOrigin } from "@/lib/site";
import { collections } from "@/data/catalogue";
import { Arrival } from "@/components/storefront/arrival";
import { CollectionNavigation } from "@/components/storefront/collection-navigation";
import { CollectionStage } from "@/components/storefront/collection-stage";
import "./arrival.css";
import "./bloom.css";
import "./collections.css";

export const metadata = pageMetadata(
  "/",
  "Valtier — Time takes many forms",
  "Time takes many forms. Enter Valtier, a fictional contemporary watchmaker, and meet the Bloom and Aperture collections.",
  {
    src: "/campaign/brand/landscape.webp",
    width: 1536,
    height: 1024,
    alt: "Bloom Ivory and Aperture Nocturne on violet glass plinths.",
    focalPoint: { x: 0.65, y: 0.5 },
  },
);
export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ collection?: string }>;
}) {
  const { collection } = await searchParams;
  const current = collections.find((c) => c.slug === collection) ?? collections[0]!;
  const stages = [current, ...collections.filter((item) => item !== current)];
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className={
        current.presentation === "shutters" ? "signature-home ap-gallery" : "signature-home"
      }
    >
      {siteOrigin && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Valtier",
              url: siteOrigin.href,
              inLanguage: "en-CA",
              description: "Fictional contemporary watchmaking portfolio.",
            }).replace(/</g, "\\u003c"),
          }}
        />
      )}
      <Arrival />
      <CollectionNavigation items={stages.map(({ slug, name }) => ({ slug, name }))} />
      {stages.map((stage) => (
        <div key={stage.slug} className="collection-chapter" id={"collection-" + stage.slug}>
          <div
            className={
              stage.presentation === "shutters" ? "ap-gallery chapter-stage" : "chapter-stage"
            }
          >
            <CollectionStage collection={stage} heading="h2" showPrices={false} />
          </div>
        </div>
      ))}
    </main>
  );
}
