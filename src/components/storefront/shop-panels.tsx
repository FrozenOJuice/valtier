"use client";
import { productPath } from "@/features/catalogue/routes";
import { bagLines, cad, itemCount, totals } from "@/features/commerce/bag";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { type CatalogueProduct } from "@/data/catalogue";
import { matchesSearch } from "@/features/catalogue/query";
import { useBag, useShopUi, useWishlist } from "@/features/storefront/state";
import { AssetImage } from "./media-image";
import { navigation } from "./navigation";
import { Icon } from "./icon";

export function ShopPanels({ finishes }: { finishes: CatalogueProduct[] }) {
  const panel = useShopUi((s) => s.panel);
  const items = useBag((s) => s.items);
  const remove = useBag((s) => s.remove);
  const close = useShopUi((s) => s.close);
  const saved = useWishlist((s) => s.saved);
  const toggle = useWishlist((s) => s.toggle);
  const dialog = useRef<HTMLDialogElement>(null);
  const focusAfterClose = useRef<HTMLElement | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    function restore() {
      void useWishlist.persist?.rehydrate();
      void useBag.persist?.rehydrate();
    }
    restore();
    useShopUi.setState({ ready: true });
    function synchronize(event: StorageEvent) {
      if (
        event.storageArea === localStorage &&
        (event.key === null ||
          event.key === "valtier-bag-preview" ||
          event.key === "valtier-contour-wishlist")
      )
        restore();
    }
    window.addEventListener("storage", synchronize);
    return () => window.removeEventListener("storage", synchronize);
  }, []);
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
    dialog.current?.close();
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
    wishlist: "Your wishlist",
    bag: "Shopping bag",
  };
  const title = panel ? titles[panel] : "";
  const amounts = totals(bagLines(items));
  const matches = finishes.filter((v) =>
    panel === "bag"
      ? items.some((line) => line.id === v.id)
      : panel === "wishlist"
        ? saved.includes(v.id)
        : matchesSearch(v, query),
  );
  function followAnchor(href: string) {
    const fragment = href.split("#")[1];
    if (fragment) focusAfterClose.current = document.getElementById(fragment);
    dismiss();
  }
  return (
    <dialog
      ref={dialog}
      className="shop-panel"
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
          {panel === "menu" && (
            <nav aria-label="Mobile navigation" className="mobile-links">
              {navigation.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => followAnchor(link.href)}>
                  {link.label}
                </Link>
              ))}
            </nav>
          )}

          {panel === "search" && (
            <div className="field">
              <label htmlFor="find-watch">Collection or dial colour</label>
              <input
                ref={search}
                type="search"
                id="find-watch"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Try Midnight"
              />
            </div>
          )}
          {(panel === "search" || panel === "wishlist" || panel === "bag") && (
            <>
              <p className="panel-status" role="status">
                {matches.length
                  ? itemCount(panel === "bag" ? amounts.count : matches.length)
                  : panel === "search"
                    ? "No matching timepieces. Try another dial colour."
                    : panel === "bag"
                      ? "Your bag is empty."
                      : "Your wishlist is empty. Select the heart beside a dial to save it."}
              </p>
              {panel !== "search" && !matches.length && (
                <Link
                  className="underlink"
                  href="/timepieces"
                  onClick={() => followAnchor("/timepieces")}
                >
                  Explore timepieces
                </Link>
              )}
              {panel === "search" && (
                <Link
                  className="underlink"
                  href={
                    query.trim()
                      ? "/timepieces?" + new URLSearchParams({ q: query }).toString()
                      : "/timepieces"
                  }
                  onClick={dismiss}
                >
                  View catalogue results
                </Link>
              )}
              <ul className="result-list">
                {matches.map((v) => (
                  <li key={v.id}>
                    <Link className="result-link" href={productPath(v.id)} onClick={dismiss}>
                      <AssetImage asset={v.views.Front} sizes="64px" />
                      <span>
                        {v.name}
                        <small>
                          {panel === "bag" &&
                            "Qty " + items.find((line) => line.id === v.id)?.quantity + " · "}
                          {v.price}
                        </small>
                      </span>
                    </Link>
                    {panel !== "search" && (
                      <button
                        className="icon-button"
                        aria-label={`Remove ${v.name} from ${panel}`}
                        onClick={() => (panel === "bag" ? remove(v.id) : toggle(v.id))}
                      >
                        <Icon name="close" />
                      </button>
                    )}
                  </li>
                ))}
              </ul>
              {panel === "bag" && matches.length > 0 && (
                <div className="preview-subtotal">
                  <span>Subtotal</span>
                  <strong>{cad(amounts.subtotal)}</strong>
                </div>
              )}
              {(panel === "bag" || panel === "wishlist") && (
                <div className="preview-actions">
                  <Link
                    className="button button-outline"
                    href={panel === "bag" ? "/bag" : "/wishlist"}
                    onClick={dismiss}
                  >
                    {panel === "bag" ? "View shopping bag" : "View wishlist"}
                  </Link>
                  {panel === "bag" && matches.length > 0 && (
                    <Link className="button button-solid" href="/checkout" onClick={dismiss}>
                      Checkout
                    </Link>
                  )}
                </div>
              )}
            </>
          )}
        </>
      )}
    </dialog>
  );
}
