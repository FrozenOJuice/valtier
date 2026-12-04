"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useBag } from "@/features/storefront/state";
import { SaveButton } from "@/components/storefront/controls";
import { createPortal } from "react-dom";
import Link from "next/link";
import { Icon } from "@/components/storefront/icon";
export function Purchase({ id, name, price }: { id: string; name: string; price: string }) {
  const add = useBag((s) => s.add);
  const inBag = useBag((s) => s.items.some((item) => item.id === id));
  const [added, setAdded] = useState(false);
  const anchor = useRef<HTMLDivElement>(null);
  const [pastPurchase, setPastPurchase] = useState(false);
  useEffect(() => {
    const el = anchor.current;
    if (!el) return;
    let frame = 0;
    function measure() {
      frame = 0;
      setPastPurchase(el!.getBoundingClientRect().bottom <= 65);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const resize = new ResizeObserver(schedule);
    resize.observe(el.closest("main") ?? el);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  const purchaseGroup = useRef<HTMLElement | null>(null);
  useLayoutEffect(() => {
    if (added && inBag)
      purchaseGroup.current?.querySelector("a")?.focus({ preventScroll: true });
  }, [added, inBag]);
  const action = inBag ? (
    <Link className="button button-solid" href="/bag">
      View shopping bag
    </Link>
  ) : (
    <button
      className="button button-solid"
      onClick={(e) => {
        purchaseGroup.current = e.currentTarget.parentElement;
        add(id);
        setAdded(true);
      }}
    >
      <Icon name="bag" />
      Add to bag
    </button>
  );
  return (
    <>
      <div ref={anchor} className="purchase-actions">
        {action}
        <SaveButton id={id} name={name} />
      </div>
      <p className="sr-only" role="status">
        {added && inBag ? name + " added to your bag." : ""}
      </p>
      {pastPurchase &&
        createPortal(
          <div className="mobile-purchase" aria-label="Purchase selected timepiece">
            <div>
              <strong>{name}</strong>
              <small>{price}</small>
            </div>
            {action}
          </div>,
          document.querySelector(".storefront") ?? document.body,
        )}
    </>
  );
}
