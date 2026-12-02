"use client";
import { useEffect, useRef, useState } from "react";
import { useBag, useShopUi } from "@/features/storefront/state";
import { SaveButton } from "@/components/storefront/controls";
import { Icon } from "@/components/storefront/icon";
export function Purchase({ id, name, price }: { id: string; name: string; price: string }) {
  const add = useBag((s) => s.add);
  const inBag = useBag((s) => s.items.some((item) => item.id === id));
  const open = useShopUi((s) => s.open);
  const anchor = useRef<HTMLDivElement>(null);
  const [pastPurchase, setPastPurchase] = useState(false);
  useEffect(() => {
    const el = anchor.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) =>
        setPastPurchase(
          Boolean(entry && entry.boundingClientRect.bottom <= (entry.rootBounds?.top ?? 0)),
        ),
      { rootMargin: "-65px 0px 100% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  function purchase(event: React.MouseEvent<HTMLButtonElement>) {
    event.currentTarget.focus({ preventScroll: true });
    if (!inBag) add(id);
    open("bag");
  }
  const action = inBag ? "View in bag" : "Add to bag";
  return (
    <>
      <div ref={anchor} className="purchase-actions">
        <button className="button button-solid" onClick={purchase}>
          <Icon name="bag" />
          {action}
        </button>
        <SaveButton id={id} name={name} />
      </div>
      {pastPurchase && (
        <div className="mobile-purchase" aria-label="Purchase selected timepiece">
          <div>
            <strong>{name}</strong>
            <small>{price}</small>
          </div>
          <button className="button button-solid" onClick={purchase}>
            {action}
          </button>
        </div>
      )}
    </>
  );
}
