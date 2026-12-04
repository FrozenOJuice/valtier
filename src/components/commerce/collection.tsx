"use client";
import { QuantityControl } from "@/components/ui/quantity-control";
import Link from "next/link";
import { useId, useState } from "react";
import { Icon } from "@/components/storefront/icon";
import { WatchPhoto } from "@/components/storefront/media-image";
import { bloomSidePhoto } from "@/data/media";
import { catalogueProducts, type CatalogueProduct } from "@/data/catalogue";
import { productPath } from "@/features/catalogue/routes";
import { bagLines, cad } from "@/features/commerce/bag";
import { useBag, useShopUi, useWishlist } from "@/features/storefront/state";
import { maximumQuantity } from "@/features/commerce/selection";
import { OrderSummary } from "./summary";

export function EmptySelection({ title, children }: { title: string; children: string }) {
  return (
    <section className="empty-selection">
      <div>
        <h2>{title}</h2>
        <p>{children}</p>
        <Link className="button button-solid" href="/timepieces">
          Browse watches
        </Link>
      </div>
      <WatchPhoto asset={bloomSidePhoto} sizes="(max-width:44rem) 36vw, 400px" />
    </section>
  );
}
function focusAfterRemoval(button: HTMLButtonElement) {
  const line = button.closest("li");
  const next = line?.nextElementSibling ?? line?.previousElementSibling;
  const target =
    next?.querySelector<HTMLElement>(".selection-card-link") ??
    document.querySelector<HTMLElement>(".transaction-title h1");
  target?.focus({ preventScroll: true });
}
function WishlistCard({
  product,
  quantity,
  onAdd,
  onRemove,
}: {
  product: CatalogueProduct;
  quantity: number;
  onAdd: () => void;
  onRemove: () => void;
}) {
  const priceId = useId();
  return (
    <li className="selection-item wishlist-card">
      <div className="selection-card-main wishlist-card-main">
        <WatchPhoto
          asset={product.views.Front}
          sizes="(max-width: 36rem) 42vw, (max-width: 52rem) 48vw, 400px"
        />
        <div className="wishlist-card-copy">
          <h2>
            <Link
              className="selection-card-link"
              href={productPath(product.id)}
              aria-describedby={priceId}
            >
              <span>{product.collection} </span>
              {product.dial}
            </Link>
          </h2>
          <p id={priceId} className="wish-price">
            {cad(product.priceInCents)}
          </p>
        </div>
      </div>
      <div className="wishlist-card-actions">
        <button
          className="button button-solid"
          disabled={quantity >= maximumQuantity}
          onClick={onAdd}
        >
          Add to bag
        </button>
        <button
          className="selection-text-action"
          aria-label={"Remove " + product.name + " from wishlist"}
          onClick={(event) => {
            focusAfterRemoval(event.currentTarget);
            onRemove();
          }}
        >
          Remove
        </button>
      </div>
    </li>
  );
}

export function SelectionPage({ mode }: { mode: "bag" | "wishlist" }) {
  const isBag = mode === "bag";
  const ready = useShopUi((s) => s.ready);
  const { items, adjust, remove, add } = useBag();
  const { saved, toggle } = useWishlist();
  const [notice, setNotice] = useState("");
  const lines = bagLines(items);
  const wishlist = isBag
    ? []
    : catalogueProducts.filter((product) => saved.includes(product.id));
  return (
    <main
      id="main-content"
      className={"transaction-frame selection-page " + mode + "-page"}
      tabIndex={-1}
    >
      <header className="selection-heading">
        <div className="transaction-title">
          <h1 tabIndex={-1}>{isBag ? "Shopping bag" : "Wishlist"}</h1>
        </div>
        <nav className="selection-tabs" aria-label="Your selections">
          <Link href="/wishlist" aria-current={!isBag ? "page" : undefined}>
            Wishlist
          </Link>
          <Link href="/bag" aria-current={isBag ? "page" : undefined}>
            Shopping bag
          </Link>
        </nav>
      </header>
      <p className="sr-only selection-notice" role="status">
        {notice}
      </p>
      {!ready ? (
        <p>Loading your selection…</p>
      ) : (isBag ? !lines.length : !wishlist.length) ? (
        <EmptySelection title={isBag ? "Your bag is empty." : "Your wishlist is empty."}>
          {isBag
            ? "Browse the collections to choose a timepiece."
            : "Use the heart on a watch to save it here."}
        </EmptySelection>
      ) : isBag ? (
        <div className="transaction-columns">
          <ul className="bag-lines">
            {lines.map(({ product, quantity, amount }) => (
              <li key={product.id} className="selection-item bag-card">
                <div className="selection-card-main bag-card-main">
                  <WatchPhoto
                    asset={product.views.Front}
                    sizes="(max-width: 40rem) 30vw, 240px"
                  />
                  <div className="bag-card-copy">
                    <h2>
                      <Link
                        className="selection-card-link bag-card-link"
                        href={productPath(product.id)}
                      >
                        <span>{product.collection} </span>
                        {product.dial}
                      </Link>
                    </h2>
                    <p className="bag-card-reference">Ref. {product.reference}</p>
                    <p className="bag-card-unit">{cad(product.priceInCents)} each</p>
                  </div>
                  <div className="bag-card-actions">
                    <button
                      type="button"
                      className="bag-card-action"
                      aria-label={"Move to wishlist: " + product.name}
                      onClick={(event) => {
                        focusAfterRemoval(event.currentTarget);
                        if (!saved.includes(product.id)) toggle(product.id);
                        remove(product.id);
                        setNotice(product.name + " moved to wishlist.");
                      }}
                    >
                      <Icon name="wishlist" />
                      <span className="bag-card-action-label">Move to wishlist</span>
                    </button>
                    <button
                      type="button"
                      className="bag-card-action bag-card-remove"
                      aria-label={"Remove " + product.name + " from bag"}
                      onClick={(event) => {
                        focusAfterRemoval(event.currentTarget);
                        remove(product.id);
                        setNotice(product.name + " removed from bag.");
                      }}
                    >
                      <Icon name="trash" />
                      <span className="bag-card-action-label">Remove</span>
                    </button>
                  </div>
                </div>
                <div className="bag-card-edit">
                  <div className="bag-card-quantity">
                    <span className="bag-card-label" aria-hidden="true">
                      Quantity
                    </span>
                    <QuantityControl
                      name={product.name}
                      value={quantity}
                      onAdjust={(delta) => adjust(product.id, delta)}
                    />
                  </div>
                  <div className="bag-card-total">
                    <span className="bag-card-label">Item total</span>
                    <strong>{cad(amount)}</strong>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <OrderSummary lines={lines}>
            <Link className="button button-solid" href="/checkout">
              Continue to checkout
            </Link>
          </OrderSummary>
        </div>
      ) : (
        <div className="wishlist-content">
          <ul className="wish-lines">
            {wishlist.map((product) => {
              const quantity = items.find((line) => line.id === product.id)?.quantity ?? 0;
              return (
                <WishlistCard
                  key={product.id}
                  product={product}
                  quantity={quantity}
                  onAdd={() => {
                    add(product.id);
                    setNotice(
                      product.name + " added to bag. Quantity " + (quantity + 1) + ".",
                    );
                  }}
                  onRemove={() => {
                    toggle(product.id);
                    setNotice(product.name + " removed from wishlist.");
                  }}
                />
              );
            })}
          </ul>
        </div>
      )}
    </main>
  );
}
