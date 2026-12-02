import Link from "next/link";
import { PanelButton } from "@/components/storefront/controls";
import { NavigationLinks } from "@/components/storefront/navigation-links";
import { StorefrontRuntime } from "@/components/storefront/storefront-runtime";
import "./storefront.css";
import "./editorial.css";
import "./discovery.css";
import "./product.css";
import "./commerce.css";

export function StorefrontShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="storefront">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <header className="shop-header">
        <div className="shop-frame header-row">
          <PanelButton name="menu" label="Open navigation" />
          <Link href="/" aria-label="Valtier home" className="wordmark shop-wordmark">
            VALTIER
          </Link>
          <nav aria-label="Main navigation" className="desktop-nav">
            <NavigationLinks />
          </nav>
          <div className="shop-tools">
            <PanelButton name="search" label="Search timepieces" />
            <PanelButton name="wishlist" label="Open wishlist" />
            <PanelButton name="bag" label="Open shopping bag" />
          </div>
        </div>
      </header>
      {children}
      <footer className="shop-footer">
        <div className="shop-frame">
          <div className="footer-nav">
            <Link className="wordmark shop-wordmark" aria-label="Valtier home" href="/">
              VALTIER
            </Link>
            <nav aria-label="Footer navigation">
              <NavigationLinks />
              <Link prefetch={false} href="/wishlist">
                View your wishlist
              </Link>
              <Link prefetch={false} href="/bag">
                View your bag
              </Link>
            </nav>
          </div>
          <div className="footer-note">
            <span>Valtier is a fictional portfolio storefront. Imagery is AI-generated.</span>
            <span>Canada · CAD</span>
          </div>
        </div>
      </footer>
      <StorefrontRuntime />
    </div>
  );
}
