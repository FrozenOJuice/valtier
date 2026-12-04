import Link from "next/link";
import { StorefrontShell } from "./(storefront)/storefront-shell";

export const metadata = {
  title: "Page unavailable — Valtier",
  description: "Find the current watch collections in Valtier’s fictional storefront.",
  robots: { index: false, follow: false },
};
export default function NotFound() {
  return (
    <StorefrontShell routeUnavailable>
      <main className="transaction-frame receipt-page" id="main-content" tabIndex={-1}>
        <div className="receipt">
          <p className="shop-kicker">404</p>
          <h1>Page unavailable</h1>
          <p>The page you requested is unavailable. Browse Bloom and Aperture in Watches.</p>
          <Link className="button button-solid" href="/timepieces">
            Browse watches
          </Link>
        </div>
      </main>
    </StorefrontShell>
  );
}
