"use client";
import Image from "next/image";
import { useState } from "react";
import { FinishButton, SaveButton } from "@/components/storefront/controls";
import { AssetImage, imageProps } from "@/components/storefront/media-image";
import type { CatalogueProduct } from "@/data/catalogue";
export function ProductCard({ product }: { product: CatalogueProduct }) {
  const [inspectAngle, setInspectAngle] = useState(false);
  const [angleReady, setAngleReady] = useState(false);
  const sizes = "(max-width: 42rem) 46vw, (max-width: 60rem) 44vw, 23vw";
  return (
    <article
      className="product-card"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setInspectAngle(true);
      }}
      onFocusCapture={(event) => {
        if (event.target.matches(":focus-visible")) setInspectAngle(true);
      }}
    >
      <FinishButton id={product.id}>
        <span className="product-images">
          <AssetImage asset={product.views.Front} sizes={sizes} />
          {inspectAngle && (
            <span
              className={angleReady ? "product-angle angle-ready" : "product-angle"}
              aria-hidden="true"
            >
              <Image
                {...imageProps(product.views.Angle, sizes)}
                alt={product.views.Angle.alt}
                onLoad={() => setAngleReady(true)}
              />
            </span>
          )}
        </span>
        <span className="product-name">{product.name}</span>
        <span className="product-price">{product.price}</span>
      </FinishButton>
      <SaveButton id={product.id} name={product.name} />
    </article>
  );
}
