"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export function CollectionNavigation({ items }: { items: { slug: string; name: string }[] }) {
  const [active, setActive] = useState(items[0]?.slug);
  const [hidden, setHidden] = useState(false);
  const destination = useRef<number | null>(null);

  useEffect(() => {
    const stages = items.map(({ slug }) => document.getElementById("collection-" + slug));
    const bar = document.getElementById("collections");
    let last = Math.max(0, window.scrollY);
    function update() {
      const y = Math.max(0, window.scrollY);
      const firstStage = stages[0]?.getBoundingClientRect().top;
      const headerBottom = bar ? parseFloat(getComputedStyle(bar).top) : 0;
      // The first stage starts at the bottom of the selector’s original position.
      if (firstStage !== undefined && firstStage >= headerBottom) setHidden(false);
      else if (destination.current !== null) {
        if (Math.abs(y - destination.current) < 2) destination.current = null;
      } else if (y < 12 || y < last - 3) setHidden(false);
      else if (y > last + 3) setHidden(true);
      if (Math.abs(y - last) > 3 || y < 12) last = y;

      const midpoint = window.innerHeight * 0.45;
      const current = stages.findLastIndex((stage) =>
        stage ? stage.getBoundingClientRect().top <= midpoint : false,
      );
      setActive(items[Math.max(0, current)]?.slug);
    }
    function resumeScrollTracking() {
      destination.current = null;
    }
    update();
    window.addEventListener("wheel", resumeScrollTracking, { passive: true });
    window.addEventListener("touchstart", resumeScrollTracking, { passive: true });
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("scrollend", resumeScrollTracking);
    return () => {
      window.removeEventListener("wheel", resumeScrollTracking);
      window.removeEventListener("touchstart", resumeScrollTracking);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("scrollend", resumeScrollTracking);
    };
  }, [items]);

  return (
    <nav
      id="collections"
      tabIndex={-1}
      className="signature-switch"
      aria-label="The collections"
      data-hidden={hidden}
    >
      <span>Collections</span>
      <div>
        {items.map(({ slug, name }) => (
          <a
            key={slug}
            href={"#collection-" + slug}
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              const stage = document.getElementById("collection-" + slug);
              const bar = event.currentTarget.closest("nav");
              if (!stage || !bar) return;
              const y = Math.max(
                0,
                window.scrollY +
                  stage.getBoundingClientRect().top -
                  bar.getBoundingClientRect().bottom,
              );
              if (Math.abs(window.scrollY - y) >= 2) destination.current = y;
              setHidden(false);
            }}
            aria-current={slug === active ? "location" : undefined}
          >
            {name}
          </a>
        ))}
      </div>
      <Link className="collection-browse" href="/timepieces" aria-label="Browse all watches">
        <span className="collection-browse-full">Browse all watches</span>
        <span className="collection-browse-short">All watches</span>
        <span aria-hidden="true">↗</span>
      </Link>
    </nav>
  );
}
