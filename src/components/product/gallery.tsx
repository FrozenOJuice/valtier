"use client";
import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import type { CatalogueProduct } from "@/data/catalogue";
import { imageProps } from "@/components/storefront/media-image";
import { Icon } from "@/components/storefront/icon";

export function ProductGallery({ product }: { product: CatalogueProduct }) {
  const views = Object.entries(product.views);
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [label, image] = views[index]!;
  function choose(next: number) {
    setIndex((next + views.length) % views.length);
    setZoom(false);
  }
  function open(zoomIn: boolean, opener: HTMLButtonElement) {
    trigger.current = opener;
    setZoom(zoomIn);
    setExpanded(true);
    viewer.current?.showModal();
  }
  useLayoutEffect(() => {
    if (expanded) stage.current?.focus({ preventScroll: true });
  }, [expanded]);
  useLayoutEffect(() => {
    const el = stage.current;
    if (el && expanded)
      el.scrollTo({
        left: (el.scrollWidth - el.clientWidth) / 2,
        top: (el.scrollHeight - el.clientHeight) / 2,
      });
  }, [zoom, expanded, index]);
  return (
    <div className="product-gallery" role="group" aria-label={product.name + " photographs"}>
      <div className="gallery-images">
        <div className="thumb-list" role="group" aria-label="Gallery views">
          {views.map(([view, asset], i) => (
            <button
              key={view}
              type="button"
              aria-label={"Show " + view.toLowerCase() + " view"}
              aria-pressed={i === index}
              onClick={() => choose(i)}
            >
              <Image {...imageProps(asset, "70px")} alt="" />
              <span>{view}</span>
            </button>
          ))}
        </div>
        <div className="gallery-main">
          <button
            type="button"
            aria-label={"Zoom " + label.toLowerCase() + " photograph"}
            className="gallery-zoom"
            onClick={(e) => open(true, e.currentTarget)}
          >
            <Image
              {...imageProps(
                image,
                "(max-width:42rem) calc(91vw - 62px), (max-width:60rem) 44vw, (max-width:90rem) 42vw, 610px",
              )}
              alt={image.alt}
              preload={index === 0}
              loading={index === 0 ? undefined : "eager"}
            />
          </button>
          <button
            className="image-tool"
            type="button"
            aria-label="Open fullscreen gallery"
            onClick={(e) => open(false, e.currentTarget)}
          >
            <Icon name="expand" />
          </button>
        </div>
      </div>
      <dialog
        className="photo-viewer"
        aria-label={product.name + " fullscreen gallery"}
        ref={viewer}
        onClose={() => {
          trigger.current?.focus({ preventScroll: true });
          setExpanded(false);
          setZoom(false);
        }}
        onKeyDown={(e) => {
          if (!zoom && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
            e.preventDefault();
            choose(index + (e.key === "ArrowLeft" ? -1 : 1));
          }
        }}
      >
        {expanded && (
          <div className="viewer-layout">
            <div className="viewer-head">
              <span>{product.name}</span>
              <button
                className="icon-button"
                onClick={() => viewer.current?.close()}
                aria-label="Close fullscreen gallery"
              >
                <Icon name="close" />
              </button>
            </div>
            <div
              ref={stage}
              className="viewer-stage"
              tabIndex={0}
              role="region"
              aria-label={zoom ? "Zoomed photograph, scroll to pan" : "Photograph"}
              style={
                {
                  "--ratio": image.width / image.height,
                  "--zoom": zoom ? 2 : 1,
                } as React.CSSProperties
              }
            >
              <Image
                {...imageProps(image, zoom ? "180vw" : "100vw")}
                alt={image.alt}
                loading="eager"
              />
            </div>
            <div className="viewer-tools">
              <button onClick={() => choose(index - 1)}>Previous</button>
              <span role="status">
                {label} · {index + 1}/{views.length}
              </span>
              <button onClick={() => choose(index + 1)}>Next</button>
              <button
                aria-pressed={zoom}
                onClick={() => {
                  setZoom(!zoom);
                  stage.current?.focus();
                }}
              >
                {zoom ? "Zoom out" : "Zoom in"}
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
