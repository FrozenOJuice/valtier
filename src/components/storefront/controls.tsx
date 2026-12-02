"use client";
import { useBag, useShopUi, useWishlist } from "@/features/storefront/state";
import { Icon } from "./icon";
export function PanelButton({
  name,
  label,
}: {
  name: "menu" | "search" | "wishlist" | "bag";
  label: string;
}) {
  const count = useBag((s) =>
    name === "bag" ? s.items.reduce((sum, line) => sum + line.quantity, 0) : 0,
  );
  const open = useShopUi((s) => s.open);
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-label={
        count ? label + ", " + count + (count === 1 ? " timepiece" : " timepieces") : label
      }
      className={`icon-button control-${name}`}
      onClick={(event) => {
        event.currentTarget.focus({ preventScroll: true });
        open(name);
      }}
    >
      <Icon name={name} />
      {count > 0 && (
        <span className="bag-count" aria-hidden="true">
          {count}
        </span>
      )}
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
