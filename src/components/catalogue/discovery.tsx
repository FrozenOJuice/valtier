"use client";
import { useSearchParams } from "next/navigation";
import { useSyncExternalStore, useRef, useLayoutEffect } from "react";
import type { CatalogueProduct } from "@/data/catalogue";
import { discover, orders, readQuery } from "@/features/catalogue/query";
import { Dropdown } from "@/components/ui/dropdown";
import { SearchField } from "@/components/ui/search-field";
import { ProductCard } from "./product-card";

const sortChoices = Object.entries(orders).map(([value, label]) => ({ value, label }));

// Controls need the new URL synchronously, including while Next is transitioning.
function subscribeToQuery(notify: () => void) {
  window.addEventListener("popstate", notify);
  window.addEventListener("catalogue-query-change", notify);
  return () => {
    window.removeEventListener("popstate", notify);
    window.removeEventListener("catalogue-query-change", notify);
  };
}
const currentQuery = () => window.location.search.slice(1);

export function Discovery({ products }: { products: CatalogueProduct[] }) {
  useLayoutEffect(() => {
    try {
      const target = location.hash.startsWith("#return-")
        ? document.getElementById(location.hash.slice(8))
        : null;
      const saved = target
        ? sessionStorage.getItem("valtier-scroll:" + location.search + "#" + target.id)
        : null;
      const y = saved !== null ? Number(saved) : history.state?.watchScroll;
      if (target || typeof y === "number") {
        // Let the route commit and native history restoration settle before positioning the grid.
        let frame = requestAnimationFrame(() => {
          frame = requestAnimationFrame(() => {
            target?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
            if (typeof y === "number") window.scrollTo({ top: y, behavior: "instant" });
            else target?.scrollIntoView({ block: "center" });
          });
        });
        return () => cancelAnimationFrame(frame);
      }
    } catch {}
  }, []);
  const params = useSearchParams();
  // Next can reuse this screen while committing a new search URL.
  useLayoutEffect(() => {
    window.dispatchEvent(new Event("catalogue-query-change"));
  }, [params]);
  const serialized = useSyncExternalStore(subscribeToQuery, currentQuery, () =>
    params.toString(),
  );
  const query = readQuery(new URLSearchParams(serialized), products);
  const requestedCollection = new URLSearchParams(serialized).get("collection");
  const collection = products.some((p) => p.collectionSlug === requestedCollection)
    ? requestedCollection
    : null;
  const results = discover(
    collection ? products.filter((p) => p.collectionSlug === collection) : products,
    query,
  );
  const families = [
    ...new Map(products.map((p) => [p.collectionSlug, p.collection])).entries(),
  ];
  const editingSearch = useRef(false);
  const resultCount = useRef<HTMLSpanElement>(null);
  function change(edit: (params: URLSearchParams) => void, replace = false) {
    const url = new URL(window.location.href);
    edit(url.searchParams);
    if (url.href !== window.location.href) {
      window.history[replace ? "replaceState" : "pushState"](null, "", url.href);
      window.dispatchEvent(new Event("catalogue-query-change"));
    }
  }
  function reset() {
    change((p) => {
      p.delete("collection");
      p.delete("q");
      p.delete("dial");
      p.delete("sort");
    });
    resultCount.current?.focus({ preventScroll: true });
  }

  const tools = (
    <div className="discovery-tools">
      <div className="query-field">
        <label htmlFor="catalogue-query">Search timepieces</label>
        <SearchField
          id="catalogue-query"
          showIcon
          placeholder="Name or finish"
          value={query.q}
          onBlur={() => {
            editingSearch.current = false;
          }}
          onChange={(text) => {
            change((p) => {
              if (text) p.set("q", text);
              else p.delete("q");
            }, editingSearch.current);
            editingSearch.current = true;
          }}
        />
      </div>
      {families.length > 1 && (
        <fieldset className="collection-filter">
          <legend>Collection</legend>
          <div className="collection-options">
            {[["", "All watches"], ...families].map(([slug, name]) => (
              <label key={slug}>
                <input
                  type="radio"
                  name="catalogue-collection"
                  value={slug}
                  checked={slug === (collection ?? "")}
                  onChange={() =>
                    change((params) => {
                      params.delete("dial");
                      if (slug) params.set("collection", slug);
                      else params.delete("collection");
                    })
                  }
                />
                <span>{name}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}
      {results.length > 0 && (
        <div className="sort-field">
          <label htmlFor="watch-sort">Sort by</label>
          <Dropdown
            id="watch-sort"
            label="Sort by"
            value={query.sort}
            options={sortChoices}
            onChange={(value) =>
              change((p) => {
                if (value === "featured") p.delete("sort");
                else p.set("sort", value);
              })
            }
          />
        </div>
      )}
    </div>
  );
  return (
    <section className="results-section shop-frame" aria-label="Watch discovery">
      {tools}
      <div className="results-line">
        <div className="count-tools">
          <span role="status" aria-live="polite" ref={resultCount} tabIndex={-1}>
            {results.length} {results.length === 1 ? "timepiece" : "timepieces"}
          </span>
          {results.length > 0 &&
            (query.q || query.dials.length > 0 || query.sort !== "featured") && (
              <button onClick={reset}>Reset view</button>
            )}
        </div>
      </div>
      {results.length > 0 ? (
        <div className="catalogue-grid">
          {results.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              lead={index === 0}
              browseQuery={serialized}
              discovery
            />
          ))}
        </div>
      ) : (
        <div className="empty-results">
          <h2>No matching timepieces</h2>
          <p>Change your search or reset the filters to see the full collection.</p>
          <button className="button button-outline" onClick={reset}>
            Show all timepieces
          </button>
        </div>
      )}
    </section>
  );
}
