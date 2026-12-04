"use client";

import { usePageFragment, replaceFragment } from "@/features/storefront/fragment";
import { AssetImage } from "./media-image";
import { productPath } from "@/features/catalogue/routes";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import type { MediaImage } from "@/data/media";

type Finish = {
  id: string;
  name: string;
  tone: string;
  price?: string;
  field: string;
  image: MediaImage;
};

export function Bloom({
  finishes,
  heading: Heading = "h1",
}: {
  finishes: Finish[];
  heading?: "h1" | "h2";
}) {
  const fragment = usePageFragment();
  const index = finishes.findIndex((f) => fragment === "finish-" + f.name.toLowerCase());
  const active = index === -1 ? null : index;
  const finish = finishes[index];
  const heroRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const previewLink = useRef<HTMLAnchorElement>(null);
  const openedFromWatch = useRef(false);
  const opening = useRef<Animation[]>([]);
  const [returning, setReturning] = useState(false);
  useLayoutEffect(() => {
    const hero = heroRef.current;
    if (!finish || !hero) return;
    // Keep the original timelines so a settled gallery can retrace the same arcs.
    const animations = hero
      .getAnimations({ subtree: true })
      .filter(
        (animation) =>
          animation instanceof CSSAnimation && animation.animationName === "bloom-open",
      );
    if (animations.length) opening.current = animations;
    if (openedFromWatch.current) {
      openedFromWatch.current = false;
      previewLink.current?.focus({ preventScroll: true });
    }
  }, [finish]);

  function selectFinish(name: string) {
    replaceFragment("finish-" + name.toLowerCase());
  }

  const restoreBloom = useCallback(async () => {
    if (returning) return;
    setReturning(true);
    headingRef.current?.focus({ preventScroll: true });
    const fragmentAtClose = location.hash;
    if (matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      const animations = opening.current;
      for (const animation of animations) {
        animation.updatePlaybackRate(-2);
        animation.play();
      }
      await Promise.allSettled(animations.map((animation) => animation.finished));
    }
    if (location.hash === fragmentAtClose) replaceFragment("");
    opening.current = [];
    setReturning(false);
  }, [returning]);

  useEffect(() => {
    const hero = heroRef.current;
    if (!finish || !hero) return;

    function closeFromBackground(event: MouseEvent) {
      if (
        !(event.target instanceof Element) ||
        event.target.closest(".bloom-petal, .bloom-preview")
      )
        return;
      restoreBloom();
    }

    hero.addEventListener("click", closeFromBackground);
    return () => hero.removeEventListener("click", closeFromBackground);
  }, [finish, restoreBloom]);

  return (
    <div
      className="bloom"
      style={{ "--bloom-field": (!returning && finish?.field) || "#ced3e4" } as CSSProperties}
    >
      <section
        ref={heroRef}
        className="bloom-hero"
        data-mode={finish ? "detail" : "radial"}
        data-returning={returning || undefined}
        aria-labelledby="bloom-title"
        onKeyDown={(event) => {
          if (event.key !== "Escape" || !finish) return;
          event.preventDefault();
          void restoreBloom();
        }}
      >
        <div className="bloom-content">
          <div className="bloom-copy">
            <Heading id="bloom-title" ref={headingRef} tabIndex={-1}>
              Bloom
            </Heading>
            <p className="bloom-instruction">Select a watch to preview it.</p>
          </div>
          <div
            className="bloom-stage"
            style={
              {
                "--bloom-turn": (index > 3 ? 6 - index : -Math.max(index, 0)) * 60 + "deg",
              } as CSSProperties
            }
          >
            <div className="bloom-orbit" aria-hidden="true">
              <span />
              <span />
            </div>
            {finishes.map((item, index) => {
              const distance = (index - (active ?? 0) + finishes.length) % finishes.length;
              const position =
                active === null
                  ? "radial"
                  : distance === 0
                    ? "selected"
                    : distance === 1
                      ? "right"
                      : distance === finishes.length - 1
                        ? "left"
                        : "away";
              const interactive = position !== "selected" && position !== "away";
              return (
                <div
                  key={item.name}
                  className="bloom-petal"
                  data-position={position}
                  style={
                    {
                      "--bloom-angle": index * 60 + "deg",
                      "--bloom-delay": index * 42 + "ms",
                    } as CSSProperties
                  }
                >
                  <button
                    type="button"
                    className="bloom-watch"
                    aria-label={"Preview Bloom " + item.name}
                    disabled={!interactive || returning}
                    aria-hidden={!interactive || undefined}
                    onClick={() => {
                      openedFromWatch.current = true;
                      selectFinish(item.name);
                    }}
                  >
                    <AssetImage
                      asset={item.image}
                      sizes="(max-width: 650px) 54vw, 420px"
                      loading="eager"
                      decorative
                      draggable={false}
                    />
                  </button>
                </div>
              );
            })}
            {finish && !returning && (
              <div className="bloom-preview">
                <p className="bloom-preview-caption" role="status">
                  <span>{finish.name}</span>
                  {finish.price && <small>{finish.price}</small>}
                </p>
                <div className="bloom-preview-actions">
                  <Link
                    ref={previewLink}
                    className="bloom-action"
                    href={productPath(finish.id)}
                  >
                    Shop Bloom {finish.name} <span aria-hidden="true">→</span>
                  </Link>
                  <button
                    type="button"
                    className="bloom-back"
                    aria-label="Back to Bloom overview"
                    onClick={restoreBloom}
                  >
                    Back
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
