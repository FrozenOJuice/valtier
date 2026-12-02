"use client";
import dynamic from "next/dynamic";
import { useEffect } from "react";
import { useWishlist, useBag, useShopUi } from "@/features/storefront/state";
const ShopPanels = dynamic(() => import("./shop-panels"), { ssr: false });
export function StorefrontRuntime() {
  const open = useShopUi((s) => Boolean(s.panel));
  useEffect(() => {
    function restore() {
      void useWishlist.persist?.rehydrate();
      void useBag.persist?.rehydrate();
    }
    restore();
    useShopUi.setState({ ready: true });
    function synchronize(event: StorageEvent) {
      if (
        event.storageArea === localStorage &&
        (event.key === null ||
          event.key === "valtier-bag-preview" ||
          event.key === "valtier-contour-wishlist")
      )
        restore();
    }
    window.addEventListener("storage", synchronize);
    return () => window.removeEventListener("storage", synchronize);
  }, []);
  return open ? <ShopPanels /> : null;
}
