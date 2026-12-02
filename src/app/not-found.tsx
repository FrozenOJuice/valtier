import Link from "next/link";
import { StorefrontShell } from "./(storefront)/storefront-shell";

export const metadata = {
  title: "Page unavailable — Valtier",
  description: "Return to the Contour collection in Valtier’s fictional storefront.",
  robots: { index: false, follow: false },
};
export default function NotFound() {
  return (
    <StorefrontShell>
      <main className="transaction-frame receipt-page" id="main-content" tabIndex={-1}>
        <div className="receipt">
          <p className="shop-kicker">404</p>
          <h1>Page unavailable</h1>
          <p>Find the current Contour collection in Timepieces.</p>
          <Link className="button button-solid" href="/timepieces">
            Explore timepieces
          </Link>
        </div>
      </main>
    </StorefrontShell>
  );
}
