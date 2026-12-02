"use client";
import { useSearchParams } from "next/navigation";
import { useSyncExternalStore, useRef } from "react";
import type { CatalogueProduct } from "@/data/catalogue";
import { discover, orders, readQuery } from "@/features/catalogue/query";
import { Icon } from "@/components/storefront/icon";
import { ProductCard } from "./product-card";

// Native controls need the new URL synchronously, including while Next is transitioning.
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
  const params = useSearchParams();
  const serialized = useSyncExternalStore(subscribeToQuery, currentQuery, () =>
    params.toString(),
  );
  const query = readQuery(new URLSearchParams(serialized), products);
  const results = discover(products, query);
  const colours = [...new Map(products.map((product) => [product.dialId, product])).values()];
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
      p.delete("q");
      p.delete("dial");
      p.delete("sort");
    });
    resultCount.current?.focus({ preventScroll: true });
  }
  return (
    <section className="results-section shop-frame" aria-label="Watch discovery">
      <div className="discovery-tools">
        {colours.length > 1 && (
          <fieldset className="dial-filters">
            <legend>Dial colour</legend>
            <div className="colour-options">
              {colours.map((p) => (
                <label key={p.dialId}>
                  <input
                    type="checkbox"
                    checked={query.dials.includes(p.dialId)}
                    onChange={(e) => {
                      const checked = e.currentTarget.checked;
                      change((params) => {
                        params.delete("dial", p.dialId);
                        if (checked) params.append("dial", p.dialId);
                      });
                    }}
                  />
                  <span className="dial-dot" style={{ backgroundColor: p.colour }} />
                  <span>{p.dial}</span>
                </label>
              ))}
            </div>
          </fieldset>
        )}
        <div className="query-field">
          <label htmlFor="catalogue-query">Search timepieces</label>
          <div>
            <Icon name="search" />
            <input
              id="catalogue-query"
              type="search"
              placeholder="Name or dial colour"
              value={query.q}
              onBlur={() => {
                editingSearch.current = false;
              }}
              onChange={(e) => {
                const text = e.currentTarget.value;
                change((p) => {
                  if (text) p.set("q", text);
                  else p.delete("q");
                }, editingSearch.current);
                editingSearch.current = true;
              }}
            />
          </div>
        </div>
      </div>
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
        {results.length > 0 && (
          <label className="sort-field">
            Sort by{" "}
            <select
              value={query.sort}
              onChange={(e) => {
                const value = e.currentTarget.value;
                change((p) => {
                  if (value === "featured") p.delete("sort");
                  else p.set("sort", value);
                });
              }}
            >
              {Object.entries(orders).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>
      {results.length > 0 ? (
        <div className="catalogue-grid">
          {results.map((product, index) => (
            <ProductCard key={product.id} product={product} lead={index === 0} />
          ))}
        </div>
      ) : (
        <div className="empty-results">
          <h2>No matching timepieces</h2>
          <p>Try another search or clear your dial selection.</p>
          <button className="button button-outline" onClick={reset}>
            Show all timepieces
          </button>
        </div>
      )}
    </section>
  );
}
