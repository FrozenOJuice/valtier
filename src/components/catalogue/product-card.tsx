"use client";
import { productPath } from "@/features/catalogue/routes";
import { useState } from "react";
import Link from "next/link";
import { SaveButton } from "@/components/storefront/controls";
import { AssetImage, WatchPhoto } from "@/components/storefront/media-image";
import { type CatalogueProduct } from "@/data/catalogue";
export function ProductCard({
  product,
  lead = false,
  discovery = false,
  browseQuery,
  frontOnly = false,
  showPrice = true,
}: {
  product: CatalogueProduct;
  lead?: boolean;
  discovery?: boolean;
  browseQuery?: string;
  frontOnly?: boolean;
  showPrice?: boolean;
}) {
  const [inspectAngle, setInspectAngle] = useState(false);
  const [angleReady, setAngleReady] = useState(false);
  const gridSizes = (ratio: number) =>
    ratio < 0.9
      ? "(max-width: 42rem) 33vw, (max-width: 65rem) 24vw, 18vw"
      : "(max-width: 42rem) 39vw, (max-width: 65rem) 28vw, 23vw";
  const sizes = (view: "Front" | "Angle") => {
    const { width, height } = product.views[view];
    return discovery ? gridSizes(width / height) : "(max-width: 42rem) 46vw, 30vw";
  };
  const Photograph = discovery ? WatchPhoto : AssetImage;
  return (
    <article
      id={discovery ? product.id : undefined}
      className="product-card"
      data-collection={product.collectionSlug}
      style={{ "--card-tone": product.colour } as React.CSSProperties}
      onPointerEnter={(event) => {
        if (!frontOnly && event.pointerType === "mouse") setInspectAngle(true);
      }}
      onFocusCapture={(event) => {
        if (!frontOnly && event.target.matches(":focus-visible")) setInspectAngle(true);
      }}
    >
      <Link
        prefetch={false}
        className="finish-link"
        onNavigate={() => {
          if (discovery) {
            const y = window.scrollY;
            history.replaceState({ ...history.state, watchScroll: y }, "");
            try {
              sessionStorage.setItem(
                "valtier-scroll:" + location.search + "#" + product.id,
                String(y),
              );
            } catch {}
          }
        }}
        href={
          productPath(product.id) +
          (discovery
            ? "?" + new URLSearchParams({ browse: browseQuery ?? "", origin: product.id })
            : "")
        }
      >
        <span className="sr-only">Explore </span>
        <span
          className={frontOnly ? "product-images related-image watch-photo" : "product-images"}
          style={
            frontOnly
              ? ({
                  "--photo-ratio": product.views.Front.width / product.views.Front.height,
                  "--watch-outline": product.views.Front.outline,
                } as React.CSSProperties)
              : undefined
          }
        >
          <Photograph
            asset={product.views.Front}
            sizes={sizes("Front")}
            loading={lead ? "eager" : "lazy"}
            fetchPriority={lead ? "high" : undefined}
            decorative
          />
          {inspectAngle && (
            <span
              className={angleReady ? "product-angle angle-ready" : "product-angle"}
              aria-hidden="true"
            >
              <Photograph
                asset={product.views.Angle}
                sizes={sizes("Angle")}
                onLoad={() => setAngleReady(true)}
              />
            </span>
          )}
        </span>
        <span className="product-name">
          <span className="card-family">{product.name.slice(0, -product.dial.length)}</span>
          {product.dial}
        </span>
        {showPrice && <span className="product-price">{product.price}</span>}
      </Link>
      <SaveButton id={product.id} name={product.name} />
    </article>
  );
}
