"use client";
import { useBag, useShopUi, useWishlist } from "@/features/storefront/state";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BagIndicator, WishlistIndicator } from "./bag-indicator";
import { Icon } from "./icon";
export function PanelButton({ name, label }: { name: "menu" | "search"; label: string }) {
  const open = useShopUi((s) => s.open);
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-label={label}
      className={`icon-button control-${name}`}
      onClick={(event) => {
        event.currentTarget.focus({ preventScroll: true });
        history.pushState(
          { valtierPanel: name, panelPath: location.pathname },
          "",
          location.href,
        );
        open(name);
      }}
    >
      <Icon name={name} />
    </button>
  );
}
export function ShoppingLink({ name }: { name: "bag" | "wishlist" }) {
  const path = usePathname();
  const count = useBag((s) => s.items.reduce((n, item) => n + item.quantity, 0));
  const bagAddCount = useShopUi((s) => (name === "bag" ? s.bagAddCount : 0));
  const label = name === "bag" ? "Shopping bag" : "Wishlist";
  return (
    <Link
      className={"icon-button control-" + name}
      href={"/" + name}
      aria-current={path === "/" + name ? "page" : undefined}
      aria-label={
        name === "bag" && count
          ? label + ", " + count + (count === 1 ? " timepiece" : " timepieces")
          : label
      }
    >
      {name === "bag" ? (
        <BagIndicator count={count} feedback={bagAddCount} />
      ) : (
        <Icon name={name} />
      )}
    </Link>
  );
}
export function SaveButton({ id, name }: { id: string; name: string }) {
  const saved = useWishlist((s) => s.saved.includes(id));
  const toggle = useWishlist((s) => s.toggle);
  const [celebrate, setCelebrate] = useState(false);
  return (
    <button
      className="icon-button save-finish"
      type="button"
      aria-label={`Save ${name}`}
      aria-pressed={saved}
      onClick={() => {
        setCelebrate(!saved);
        toggle(id);
      }}
    >
      <WishlistIndicator saved={saved} celebrate={celebrate} />
    </button>
  );
}

export function SkipContent() {
  return (
    <a
      className="skip-link"
      href="#main-content"
      onClick={(event) => {
        const target = document.getElementById("main-content");
        if (target) {
          event.preventDefault();
          target.focus({ preventScroll: true });
          target.scrollIntoView({ block: "start" });
        }
      }}
    >
      Skip to content
    </a>
  );
}
