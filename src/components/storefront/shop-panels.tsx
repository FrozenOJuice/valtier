"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { CatalogueProduct } from "@/data/catalogue";
import { matchesSearch } from "@/features/catalogue/query";
import { useShopUi, useWishlist } from "@/features/storefront/state";
import { AssetImage } from "./media-image";
import { navigation } from "./navigation";
import { Icon } from "./icon";

function FinishStudy({ finish }: { finish: CatalogueProduct }) {
  const [view, setView] = useState<keyof CatalogueProduct["views"]>("Front");
  const saved = useWishlist((s) => s.saved.includes(finish.id));
  const toggle = useWishlist((s) => s.toggle);
  return (
    <>
      <div className="study-photo">
        <AssetImage asset={finish.views[view]} sizes="(max-width: 32rem) 85vw, 420px" />
      </div>
      <div className="study-views" role="group" aria-label="Watch views">
        {(["Front", "Angle", "Dial"] as const).map((option) => (
          <button key={option} aria-pressed={view === option} onClick={() => setView(option)}>
            {option}
          </button>
        ))}
      </div>
      <div className="study-price">
        <span>{finish.price}</span>
        <button className="inline-save" aria-pressed={saved} onClick={() => toggle(finish.id)}>
          <Icon name="wishlist" filled={saved} />
          {saved ? "Saved to wishlist" : "Save to wishlist"}
        </button>
      </div>
      <dl className="spec-list">
        {Object.entries(finish.specifications).map(([key, value]) => (
          <div key={key}>
            <dt>{key}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

export function ShopPanels({ finishes }: { finishes: CatalogueProduct[] }) {
  const panel = useShopUi((s) => s.panel);
  const open = useShopUi((s) => s.open);
  const close = useShopUi((s) => s.close);
  const saved = useWishlist((s) => s.saved);
  const toggle = useWishlist((s) => s.toggle);
  const dialog = useRef<HTMLDialogElement>(null);
  const focusAfterClose = useRef<HTMLElement | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [returnTo, setReturnTo] = useState<"search" | "wishlist" | null>(null);
  useEffect(() => {
    void useWishlist.persist?.rehydrate();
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
    setReturnTo(null);
    setQuery("");
    close();
  }
  const selected =
    typeof panel === "object" && panel
      ? finishes.find((v) => v.id === panel.finish)
      : undefined;
  const titles = {
    menu: "Navigation",
    search: "Search timepieces",
    wishlist: "Your wishlist",
    bag: "Shopping bag",
  };
  const title = typeof panel === "string" ? titles[panel] : (selected?.name ?? "");
  const matches = finishes.filter((v) =>
    panel === "wishlist" ? saved.includes(v.id) : matchesSearch(v, query),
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
          {panel === "bag" && (
            <>
              <p>
                Purchasing is planned for a later phase of this portfolio storefront. You can
                explore the collection and save your favourite dials.
              </p>
              <Link
                className="underlink"
                href="/timepieces"
                onClick={() => followAnchor("/timepieces")}
              >
                Explore timepieces
              </Link>
            </>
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
          {(panel === "search" || panel === "wishlist") && (
            <>
              <p className="panel-status" role="status">
                {matches.length
                  ? `${matches.length} ${matches.length === 1 ? "timepiece" : "timepieces"}`
                  : panel === "search"
                    ? "No matching timepieces. Try another dial colour."
                    : "Your wishlist is empty. Select the heart beside a dial to save it."}
              </p>
              {panel === "wishlist" && !matches.length && (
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
                    <button
                      className="result-link"
                      onClick={() => {
                        setReturnTo(panel);
                        open({ finish: v.id });
                      }}
                    >
                      <AssetImage asset={v.views.Front} sizes="64px" />
                      <span>
                        {v.name}
                        <small>{v.price}</small>
                      </span>
                    </button>
                    {panel === "wishlist" && (
                      <button
                        className="icon-button"
                        aria-label={`Remove ${v.name} from wishlist`}
                        onClick={() => toggle(v.id)}
                      >
                        <Icon name="close" />
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </>
          )}
          {selected && (
            <>
              <FinishStudy key={selected.id} finish={selected} />
              {returnTo && (
                <button
                  className="underlink"
                  onClick={() => {
                    if (returnTo) open(returnTo);
                  }}
                >
                  Back to {returnTo}
                </button>
              )}
            </>
          )}
        </>
      )}
    </dialog>
  );
}
