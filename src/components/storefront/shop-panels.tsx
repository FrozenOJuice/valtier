"use client";
import { productPath } from "@/features/catalogue/routes";
import { itemCount } from "@/features/commerce/bag";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { catalogueProducts } from "@/data/catalogue";
import { matchesSearch } from "@/features/catalogue/query";
import { useShopUi } from "@/features/storefront/state";
import { SearchField } from "@/components/ui/search-field";
import { WatchPhoto } from "./media-image";
import { NavigationLinks } from "./navigation-links";
import { Icon } from "./icon";

export default function ShopPanels() {
  const panel = useShopUi((s) => s.panel);
  const close = useShopUi((s) => s.close);
  const dialog = useRef<HTMLDialogElement>(null);
  const focusAfterClose = useRef<HTMLElement | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState<string>(() =>
    typeof history.state?.watchQuery === "string" ? history.state.watchQuery : "",
  );

  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (!panel) {
      if (node.open) node.close();
      return;
    }
    if (!node.open) {
      focusAfterClose.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      node.showModal();
    }
    node.scrollTop = 0;
    (panel === "search" ? search.current : heading.current)?.focus({ preventScroll: true });
  }, [panel]);
  function dismiss() {
    if (history.state?.valtierPanel === panel) history.back();
    else dialog.current?.close();
  }
  function onClosed() {
    focusAfterClose.current?.focus({ preventScroll: true });
    focusAfterClose.current = null;
    setQuery("");
    close();
  }
  const titles = {
    menu: "Navigation",
    search: "Search timepieces",
  };
  const title = panel ? titles[panel] : "";
  const matches = catalogueProducts.filter((v) => !v.archived && matchesSearch(v, query));
  return (
    <dialog
      ref={dialog}
      className="shop-panel"
      data-panel={panel ?? undefined}
      aria-labelledby="panel-title"
      onClose={onClosed}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          dismiss();
        }
      }}
      onClick={(e) => {
        if (e.target === dialog.current) {
          const rect = dialog.current.getBoundingClientRect();
          if (
            e.clientX < rect.left ||
            e.clientX > rect.right ||
            e.clientY < rect.top ||
            e.clientY > rect.bottom
          )
            dismiss();
        }
      }}
    >
      {panel && (
        <>
          <div className="panel-head">
            <h2 ref={heading} id="panel-title" tabIndex={-1}>
              {title}
            </h2>
            <button aria-label="Close panel" className="icon-button" onClick={dismiss}>
              <Icon name="close" />
            </button>
          </div>
          {panel === "search" && (
            <div className="panel-controls">
              <div className="field">
                <label htmlFor="find-watch">Collection, finish or material</label>
                <SearchField
                  inputRef={search}
                  id="find-watch"
                  autoComplete="off"
                  value={query}
                  onChange={(value) => {
                    setQuery(value);
                    history.replaceState({ ...history.state, watchQuery: value }, "");
                  }}
                />
              </div>
            </div>
          )}
          <div className="panel-body">
            {panel === "menu" && (
              <nav aria-label="Mobile navigation" className="mobile-links">
                <NavigationLinks onNavigate={close} />
              </nav>
            )}
            {panel === "search" && (
              <>
                <p className="panel-status" role="status">
                  {matches.length
                    ? itemCount(matches.length)
                    : "No matching watches. Try another name, finish or material."}
                </p>
                <ul className="result-list">
                  {matches.map((v) => (
                    <li key={v.id}>
                      <Link
                        className="result-link"
                        href={productPath(v.id)}
                        onNavigate={close}
                      >
                        <WatchPhoto asset={v.views.Front} sizes="72px" />
                        <span>
                          {v.name}
                          <small>{v.price}</small>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
          {panel === "search" && matches.length > 0 && (
            <div className="panel-foot">
              <Link
                className="button button-solid"
                href={
                  query.trim()
                    ? "/timepieces?" + new URLSearchParams({ q: query }).toString()
                    : "/timepieces"
                }
                onNavigate={close}
              >
                View results in Watches
              </Link>
            </div>
          )}
        </>
      )}
    </dialog>
  );
}
