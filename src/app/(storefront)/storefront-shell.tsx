import Link from "next/link";
import { PanelButton, ShoppingLink, SkipContent } from "@/components/storefront/controls";
import { NavigationLinks, MobileLocation } from "@/components/storefront/navigation-links";
import { StorefrontRuntime } from "@/components/storefront/storefront-runtime";
import "./storefront.css";
import "./editorial.css";
import "./discovery.css";
import "./product.css";
import "./commerce.css";
import "./visual.css";
import "./collections.css";
import "./refinement.css";
import "./checkout.css";

export function StorefrontShell({
  children,
  routeUnavailable = false,
}: {
  children: React.ReactNode;
  routeUnavailable?: boolean;
}) {
  return (
    <div className="storefront">
      <SkipContent />
      <header className="shop-header">
        <div className="shop-frame header-row">
          <PanelButton name="menu" label="Open navigation" />
          <Link href="/" aria-label="Valtier home" className="wordmark shop-wordmark">
            VALTIER
          </Link>
          <nav aria-label="Main navigation" className="desktop-nav">
            <NavigationLinks routeUnavailable={routeUnavailable} />
          </nav>
          <div className="shop-tools">
            <PanelButton name="search" label="Search timepieces" />
            <ShoppingLink name="wishlist" />
            <ShoppingLink name="bag" />
          </div>
        </div>
        {!routeUnavailable && <MobileLocation />}
      </header>
      {children}
      <footer className="shop-footer">
        <div className="shop-frame">
          <div className="footer-directory">
            <Link className="footer-wordmark" aria-label="Valtier home" href="/">
              VALTIER
            </Link>
            <div className="footer-nav">
              <div>
                <p>Valtier</p>
                <nav aria-label="Footer navigation">
                  <NavigationLinks routeUnavailable={routeUnavailable} />
                </nav>
              </div>
              <div>
                <p>Your selections</p>
                <nav aria-label="Shopping links">
                  <Link prefetch={false} href="/wishlist">
                    Wishlist
                  </Link>
                  <Link prefetch={false} href="/bag">
                    Shopping bag
                  </Link>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </footer>
      <StorefrontRuntime />
    </div>
  );
}
