"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { readReceipt } from "@/features/commerce/checkout";
import { cad, deliveryMethods, itemCount } from "@/features/commerce/bag";
import { useShopUi } from "@/features/storefront/state";
function ReceiptDetails() {
  const [receipt] = useState(readReceipt);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
  }, []);
  return receipt ? (
    <section className="receipt receipt-complete">
      <header className="receipt-message">
        <h1 ref={heading} tabIndex={-1}>
          Order confirmed
        </h1>
        <p>This was a simulated order. No payment was taken and no watches will be shipped.</p>
      </header>
      <dl className="receipt-register">
        <div className="receipt-reference">
          <dt>Order reference</dt>
          <dd>{receipt.reference}</dd>
        </div>
        <div>
          <dt>Selection</dt>
          <dd>{itemCount(receipt.count)}</dd>
        </div>
        <div>
          <dt>Delivery</dt>
          <dd>{deliveryMethods[receipt.delivery].name}</dd>
        </div>
        <div className="grand-total">
          <dt>Demo order total</dt>
          <dd>{cad(receipt.total)}</dd>
        </div>
      </dl>
      <div className="receipt-actions">
        <Link className="button button-solid" href="/timepieces">
          Browse watches
        </Link>
      </div>
    </section>
  ) : (
    <section className="receipt receipt-empty">
      <h1 ref={heading} tabIndex={-1}>
        No completed order
      </h1>
      <p>Complete a simulated checkout to see your order reference here.</p>
      <Link className="button button-solid" href="/bag">
        View shopping bag
      </Link>
    </section>
  );
}
export function Confirmation() {
  const ready = useShopUi((s) => s.ready);
  return (
    <main tabIndex={-1} id="main-content" className="transaction-frame receipt-page">
      {ready ? <ReceiptDetails /> : <p role="status">Loading order confirmation…</p>}
    </main>
  );
}
