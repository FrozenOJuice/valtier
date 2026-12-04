"use client";

import Link from "next/link";
import { useRef, useState, type CSSProperties } from "react";
import { AssetImage } from "./media-image";
import { productPath } from "@/features/catalogue/routes";
import { usePageFragment, replaceFragment } from "@/features/storefront/fragment";
import type { CatalogueProduct } from "@/data/catalogue";
import type { MediaImage } from "@/data/media";

const views = {
  Assembly: { label: "Watch", image: "Angle" },
  Bridges: { label: "Dial detail", image: "Dial" },
  Reverse: { label: "Caseback", image: "Caseback" },
} as const;

type View = keyof typeof views;
const viewEntries = Object.entries(views) as [View, (typeof views)[View]][];
const indexDepths = [0.05, 0.6, 0.78, 0.6, 0.05];

type PhotoFrame = {
  image: MediaImage;
  editionIndex: number;
  view: View;
};

export function Aperture({
  products,
  heading: Heading = "h1",
  showPrice = true,
}: {
  products: CatalogueProduct[];
  heading?: "h1" | "h2";
  showPrice?: boolean;
}) {
  const [edition, view] = usePageFragment().split("/");
  const product =
    products.find((p) => p.dialId === edition) ??
    products.find((p) => p.dialId === "nocturne") ??
    products[0]!;
  const selected = view && Object.hasOwn(views, view) ? (view as View) : "Assembly";
  const image = product.views[views[selected].image] ?? product.views.Angle;
  const editionIndex = products.indexOf(product);

  return (
    <section className="ap-instrument" aria-labelledby="aperture-title">
      <Heading id="aperture-title">Aperture</Heading>
      <div
        className="ap-plate"
        style={
          {
            "--ap-edition": (editionIndex + 0.5) / products.length,
          } as CSSProperties
        }
      >
        <AperturePhoto
          frame={{
            image,
            editionIndex,
            view: selected,
          }}
        />
        <div
          className="ap-index"
          role="group"
          aria-label="Select an Aperture edition"
          onKeyDown={(event) => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            const step = event.key === "ArrowLeft" ? -1 : 1;
            const next = (editionIndex + step + products.length) % products.length;
            replaceFragment(products[next]!.dialId + "/" + selected);
            event.currentTarget
              .querySelectorAll("button")
              [next]?.focus({ preventScroll: true });
          }}
        >
          <svg
            className="ap-index-rail"
            viewBox="0 0 500 36"
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M50 2Q250 54 450 2" vectorEffect="non-scaling-stroke" />
          </svg>
          <span className="ap-index-pointer" aria-hidden="true" />
          {products.map((p, index) => (
            <button
              key={p.id}
              type="button"
              style={{ "--ap-index-depth": indexDepths[index] } as CSSProperties}
              aria-pressed={p === product}
              onClick={() => replaceFragment(p.dialId + "/" + selected)}
            >
              {p.dial}
            </button>
          ))}
        </div>
        <div className="ap-views" role="group" aria-label="Photographic view">
          {viewEntries.map(([key, details]) => (
            <button
              key={key}
              type="button"
              aria-pressed={key === selected}
              onClick={() => replaceFragment(product.dialId + "/" + key)}
            >
              {details.label}
            </button>
          ))}
        </div>
      </div>
      <div className="ap-console">
        <div className="ap-selection" role="status">
          <span className="ap-finish">{product.dial}</span>
          {showPrice && <span className="ap-price">{product.price}</span>}
        </div>
        <Link
          className="ap-product"
          href={productPath(product.id)}
          aria-label={`Shop ${product.name}`}
        >
          Shop<span className="ap-product-name"> {product.name}</span>
          <span className="ap-product-arrow" aria-hidden="true">
            →
          </span>
        </Link>
      </div>
    </section>
  );
}

function AperturePhoto({ frame }: { frame: PhotoFrame }) {
  const [shown, setShown] = useState(frame);
  const [entering, setEntering] = useState<PhotoFrame | null>(null);
  const loaded = useRef<{ src: string; element: HTMLImageElement } | null>(null);

  const pending =
    frame.image.src !== shown.image.src && frame.image.src !== entering?.image.src
      ? frame
      : null;
  const layers = [shown, entering, pending];
  const active = entering ?? shown;
  const editionStep = active.editionIndex - shown.editionIndex;
  const motion = editionStep
    ? "edition"
    : active.view === "Reverse" || shown.view === "Reverse"
      ? "focus"
      : "dial";
  const photoSizes =
    "(max-width: 700px) and (max-height: 700px) 165px, (max-width: 700px) 86vw, (min-width: 1200px) 540px, 47vw";

  function reveal(photo: PhotoFrame) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setShown(photo);
    else setEntering(photo);
  }

  function finishReveal() {
    if (!entering) return;
    setShown(entering);
    setEntering(null);
    // Finish the current exchange before revealing the latest loaded choice.
    if (
      pending &&
      loaded.current?.src === pending.image.src &&
      loaded.current.element.isConnected
    ) {
      reveal(pending);
    } else if (frame.image.src === shown.image.src) {
      reveal(shown);
    }
  }

  return (
    <div
      className="ap-optic"
      style={
        {
          "--ap-turn": `${active.editionIndex * 48}deg`,
          "--ap-direction": Math.sign(editionStep),
        } as CSSProperties
      }
    >
      <div
        className="ap-photo"
        data-motion={motion}
        data-pullback={active.view === "Assembly"}
      >
        {layers.map((photo) => {
          if (!photo) return null;
          const phase =
            photo === shown
              ? entering
                ? "leaving"
                : "shown"
              : photo === entering
                ? "entering"
                : "pending";

          return (
            <div
              key={photo.image.src}
              className="ap-photo-layer"
              data-phase={phase}
              aria-hidden={phase === "pending" || phase === "leaving"}
              onAnimationEnd={phase === "entering" ? finishReveal : undefined}
            >
              <AssetImage
                asset={photo.image}
                sizes={photoSizes}
                quality={85}
                loading={phase === "pending" ? "eager" : undefined}
                onLoad={(event) => {
                  if (phase !== "pending") return;
                  loaded.current = { src: photo.image.src, element: event.currentTarget };
                  if (!entering) reveal(photo);
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
