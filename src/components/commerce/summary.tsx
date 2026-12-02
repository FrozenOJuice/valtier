import type { ReactNode } from "react";
import { AssetImage } from "@/components/storefront/media-image";
import {
  cad,
  itemCount,
  totals,
  type DeliveryMethod,
  type OrderLine,
} from "@/features/commerce/bag";

export function OrderSummary({
  lines,
  method = "standard",
  showItems = false,
  children,
}: {
  lines: OrderLine[];
  method?: DeliveryMethod;
  showItems?: boolean;
  children?: ReactNode;
}) {
  const amounts = totals(lines, method);
  return (
    <aside className="order-summary" aria-label="Order summary">
      <div className="summary-heading">
        <h2>Order summary</h2>
        <span>{itemCount(amounts.count)}</span>
      </div>
      {showItems && (
        <ul className="summary-lines">
          {lines.map(({ product, quantity, amount }) => (
            <li key={product.id}>
              <AssetImage decorative asset={product.views.Front} sizes="58px" />
              <div>
                <strong>{product.name}</strong>
                <small>
                  Qty {quantity} · {product.reference}
                </small>
              </div>
              <span>{cad(amount)}</span>
            </li>
          ))}
        </ul>
      )}
      <dl className="amounts">
        <div>
          <dt>Subtotal</dt>
          <dd>{cad(amounts.subtotal)}</dd>
        </div>
        <div>
          <dt>{method === "express" ? "Express" : "Standard"} delivery</dt>
          <dd>{amounts.delivery ? cad(amounts.delivery) : "Included"}</dd>
        </div>
        <div>
          <dt>Demo tax (5%)</dt>
          <dd>{cad(amounts.tax)}</dd>
        </div>
        <div className="grand-total">
          <dt>Total</dt>
          <dd>{cad(amounts.total)}</dd>
        </div>
      </dl>
      {children}
      <p className="summary-note">
        Shipping and tax are simulated. All amounts are in Canadian dollars.
      </p>
    </aside>
  );
}
