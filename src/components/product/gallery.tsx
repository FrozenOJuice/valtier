"use client";
import { useState } from "react";
import type { CatalogueProduct } from "@/data/catalogue";
import { AssetImage } from "@/components/storefront/media-image";

const viewOrder = ["Front", "Angle", "Profile", "Dial", "Caseback"] as const;

export function ProductGallery({ product }: { product: CatalogueProduct }) {
  const views = viewOrder.flatMap((view) => {
    const image = product.views[view];
    return image ? [[view === "Profile" ? "Side" : view, image] as const] : [];
  });
  const [index, setIndex] = useState(0);
  const [label, image] = views[index]!;

  return (
    <div className="product-gallery" role="group" aria-label={product.name + " photographs"}>
      <div className="gallery-images">
        <div
          className="gallery-main"
          style={
            {
              "--photo-ratio": image.width / image.height,
              "--photo-width": `${image.width}px`,
              "--watch-outline": image.outline,
            } as React.CSSProperties
          }
        >
          <span className="gallery-photo watch-photo" data-view={label} key={label}>
            <AssetImage
              asset={image}
              sizes="(max-width:44rem) 80vw, (max-width:68rem) 46vw, (max-width:105rem) 40vw, 620px"
              quality={85}
              preload={index === 0}
              loading={index === 0 ? undefined : "eager"}
            />
          </span>
        </div>
        <div className="thumb-list" role="group" aria-label="Gallery views">
          {views.map(([view, asset], i) => (
            <button
              key={view}
              type="button"
              aria-label={"Show " + view.toLowerCase() + " view"}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              <span className="gallery-thumbnail" data-view={view}>
                <span
                  className="watch-photo"
                  style={
                    {
                      "--photo-ratio": asset.width / asset.height,
                      "--watch-outline": asset.outline,
                    } as React.CSSProperties
                  }
                >
                  <AssetImage asset={asset} sizes="70px" decorative />
                </span>
              </span>
              <span>{view}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
