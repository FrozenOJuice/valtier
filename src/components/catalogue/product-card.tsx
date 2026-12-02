"use client";
import { productPath } from "@/features/catalogue/routes";
import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import { SaveButton } from "@/components/storefront/controls";
import { imageProps } from "@/components/storefront/media-image";
import { type CatalogueProduct } from "@/data/catalogue";
export function ProductCard({
  product,
  lead = false,
}: {
  product: CatalogueProduct;
  lead?: boolean;
}) {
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
      <Link prefetch={false} className="finish-link" href={productPath(product.id)}>
        <span className="sr-only">Explore </span>
        <span className="product-images">
          <Image
            {...imageProps(product.views.Front, sizes)}
            loading={lead ? "eager" : "lazy"}
            fetchPriority={lead ? "high" : undefined}
            alt=""
          />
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
      </Link>
      <SaveButton id={product.id} name={product.name} />
    </article>
  );
}
