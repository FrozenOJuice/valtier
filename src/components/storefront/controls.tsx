"use client";
import { useShopUi, useWishlist } from "@/features/storefront/state";
import { Icon } from "./icon";
export function PanelButton({
  name,
  label,
}: {
  name: "menu" | "search" | "wishlist" | "bag";
  label: string;
}) {
  const open = useShopUi((s) => s.open);
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-label={label}
      className={`icon-button control-${name}`}
      onClick={() => open(name)}
    >
      <Icon name={name} />
    </button>
  );
}
export function FinishButton({ id, children }: { id: string; children: React.ReactNode }) {
  const open = useShopUi((s) => s.open);
  return (
    <button
      type="button"
      className="finish-link"
      aria-haspopup="dialog"
      onClick={() => open({ finish: id })}
    >
      <span className="sr-only">Explore </span>
      {children}
    </button>
  );
}
export function SaveButton({ id, name }: { id: string; name: string }) {
  const saved = useWishlist((s) => s.saved.includes(id));
  const toggle = useWishlist((s) => s.toggle);
  return (
    <button
      className="icon-button save-finish"
      type="button"
      aria-label={`Save ${name}`}
      aria-pressed={saved}
      onClick={() => toggle(id)}
    >
      <Icon name="wishlist" filled={saved} />
    </button>
  );
}
