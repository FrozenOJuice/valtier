"use client";
import Link from "next/link";
import { useState } from "react";
import { readReceipt } from "@/features/commerce/checkout";
import { cad, deliveryMethods, itemCount } from "@/features/commerce/bag";
import { useShopUi } from "@/features/storefront/state";
function ReceiptDetails() {
  const [receipt] = useState(readReceipt);
  return receipt ? (
    <section className="receipt">
      <p className="shop-kicker">Simulated order</p>
      <h1>Order confirmed.</h1>
      <p>Your demo order is complete. No payment was taken and no shipment will be made.</p>
      <dl className="receipt-details">
        <div>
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
          <dt>Order total</dt>
          <dd>{cad(receipt.total)}</dd>
        </div>
      </dl>
      <Link className="button button-solid" href="/timepieces">
        Continue exploring
      </Link>
    </section>
  ) : (
    <section className="receipt">
      <h1>No completed order</h1>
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
      {ready ? <ReceiptDetails /> : <p>Loading order confirmation…</p>}
    </main>
  );
}
