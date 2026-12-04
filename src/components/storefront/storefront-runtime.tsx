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
    function restorePanel() {
      const panel =
        history.state?.panelPath === location.pathname ? history.state.valtierPanel : null;
      const previous = useShopUi.getState().panel;
      if (previous && !panel)
        requestAnimationFrame(() =>
          document
            .querySelector<HTMLElement>(".control-" + previous)
            ?.focus({ preventScroll: true }),
        );
      useShopUi.setState({ panel: panel === "search" || panel === "menu" ? panel : null });
    }
    restorePanel();
    window.addEventListener("popstate", restorePanel);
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
    return () => {
      window.removeEventListener("storage", synchronize);
      window.removeEventListener("popstate", restorePanel);
    };
  }, []);
  return open ? <ShopPanels /> : null;
}
