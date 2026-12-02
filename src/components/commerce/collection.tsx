"use client";
import { QuantityControl } from "@/components/ui/quantity-control";
import Link from "next/link";
import { useState } from "react";
import { AssetImage } from "@/components/storefront/media-image";
import { catalogueProducts } from "@/data/catalogue";
import { productPath } from "@/features/catalogue/routes";
import { bagLines, cad, itemCount, totals } from "@/features/commerce/bag";
import { useBag, useShopUi, useWishlist } from "@/features/storefront/state";
import { maximumQuantity } from "@/features/commerce/selection";
import { OrderSummary } from "./summary";

export function EmptySelection({ title, children }: { title: string; children: string }) {
  return (
    <section className="empty-selection">
      <h2>{title}</h2>
      <p>{children}</p>
      <Link className="button button-solid" href="/timepieces">
        Explore timepieces
      </Link>
    </section>
  );
}
function focusAfterRemoval(button: HTMLButtonElement) {
  const line = button.closest("li");
  const next = line?.nextElementSibling ?? line?.previousElementSibling;
  const target =
    next?.querySelector<HTMLElement>(".selection-details h2 a") ??
    document.querySelector<HTMLElement>(".transaction-title h1");
  target?.focus({ preventScroll: true });
}
export function SelectionPage({ mode }: { mode: "bag" | "wishlist" }) {
  const isBag = mode === "bag";
  const ready = useShopUi((s) => s.ready);
  const { items, adjust, remove, add } = useBag();
  const { saved, toggle } = useWishlist();
  const [notice, setNotice] = useState("");
  const lines = bagLines(items);
  const products = isBag
    ? lines.map((line) => line.product)
    : catalogueProducts.filter((product) => saved.includes(product.id));
  const count = isBag ? totals(lines).count : products.length;
  return (
    <main id="main-content" className="transaction-frame selection-page" tabIndex={-1}>
      <nav className="selection-tabs" aria-label="Your selections">
        <Link href="/bag" aria-current={isBag ? "page" : undefined}>
          Shopping bag
        </Link>
        <Link href="/wishlist" aria-current={!isBag ? "page" : undefined}>
          Wishlist
        </Link>
      </nav>
      <div className="transaction-title">
        <h1 tabIndex={-1}>{isBag ? "Shopping bag" : "Wishlist"}</h1>
        {ready && count > 0 && <p>{itemCount(count)}</p>}
      </div>
      <p className="selection-notice" role="status">
        {notice}
      </p>
      {!ready ? (
        <p>Loading your selection…</p>
      ) : !products.length ? (
        <EmptySelection title={isBag ? "Your bag is empty." : "Your wishlist is empty."}>
          {isBag
            ? "Explore the collection to choose a timepiece."
            : "Save a timepiece with the heart beside its dial."}
        </EmptySelection>
      ) : (
        <div className={isBag ? "transaction-columns" : "wishlist-content"}>
          <ul className={isBag ? "bag-lines" : "wish-lines"}>
            {products.map((product) => {
              const quantity = items.find((line) => line.id === product.id)?.quantity ?? 0;
              return (
                <li key={product.id} className="selection-item">
                  <Link
                    className="selection-photo"
                    href={productPath(product.id)}
                    aria-label={"View " + product.name}
                  >
                    <AssetImage
                      asset={product.views.Front}
                      sizes={
                        isBag
                          ? "(max-width: 40rem) 96px, 150px"
                          : "(max-width: 60rem) 45vw, 290px"
                      }
                    />
                  </Link>
                  <div className="selection-details">
                    <small className="shop-kicker">Ref. {product.reference}</small>
                    <h2>
                      <Link href={productPath(product.id)}>{product.name}</Link>
                    </h2>
                    <p className="finish-info">
                      <span style={{ background: product.colour }} />
                      {product.dial} dial
                    </p>
                    {isBag ? (
                      <>
                        <p className="unit-price">{cad(product.priceInCents)} each</p>
                        <div className="line-amount">
                          <QuantityControl
                            name={product.name}
                            value={quantity}
                            onAdjust={(delta) => {
                              adjust(product.id, delta);
                              setNotice(
                                product.name +
                                  " quantity changed to " +
                                  (quantity + delta) +
                                  ".",
                              );
                            }}
                          />
                          <strong>{cad(quantity * product.priceInCents)}</strong>
                        </div>
                      </>
                    ) : (
                      <p className="wish-price">{cad(product.priceInCents)}</p>
                    )}
                    <div className="item-actions">
                      {isBag ? (
                        <button
                          onClick={(event) => {
                            focusAfterRemoval(event.currentTarget);
                            if (!saved.includes(product.id)) toggle(product.id);
                            remove(product.id);
                            setNotice(product.name + " moved to wishlist.");
                          }}
                        >
                          Move to wishlist
                        </button>
                      ) : (
                        <button
                          className="button button-outline"
                          disabled={quantity >= maximumQuantity}
                          onClick={() => {
                            add(product.id);
                            setNotice(
                              product.name + " added to bag. Quantity " + (quantity + 1) + ".",
                            );
                          }}
                        >
                          Add to bag
                        </button>
                      )}
                      <button
                        aria-label={"Remove " + product.name + " from " + mode}
                        onClick={(event) => {
                          focusAfterRemoval(event.currentTarget);
                          if (isBag) remove(product.id);
                          else toggle(product.id);
                          setNotice(product.name + " removed from " + mode + ".");
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          {isBag && (
            <OrderSummary lines={lines}>
              <Link className="button button-solid" href="/checkout">
                Continue to checkout <span aria-hidden="true">→</span>
              </Link>
            </OrderSummary>
          )}
        </div>
      )}
    </main>
  );
}
