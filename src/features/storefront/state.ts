"use client";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { productIds } from "@/data/product-ids";
import { bloomFinishesById } from "@/data/bloom";
import { maximumQuantity, restoreBag, type BagItem } from "@/features/commerce/selection";
export type Panel = "menu" | "search";
type Ui = {
  ready: boolean;
  panel: Panel | null;
  bagAddCount: number;
  announceBagAdd: () => void;
  open: (panel: Panel) => void;
  close: () => void;
};
export const useShopUi = create<Ui>((set) => ({
  ready: false,
  panel: null,
  bagAddCount: 0,
  announceBagAdd: () => set(({ bagAddCount }) => ({ bagAddCount: bagAddCount + 1 })),
  open: (panel) => set({ panel }),
  close: () => set({ panel: null }),
}));

type Wishlist = { saved: string[]; toggle: (id: string) => void };
export const useWishlist = create<Wishlist>()(
  persist(
    (set) => ({
      saved: [],
      toggle: (id) =>
        set(({ saved }) => ({
          saved: saved.includes(id) ? saved.filter((item) => item !== id) : [...saved, id],
        })),
    }),
    {
      name: "valtier-contour-wishlist",
      storage: createJSONStorage(() => window.localStorage),
      skipHydration: true,
      version: 1,
      migrate: (old) => {
        const legacy = (old as Partial<Wishlist> | null)?.saved;
        return {
          saved: bloomFinishesById
            .filter((v) => Array.isArray(legacy) && legacy.includes(v.id))
            .map((v) => "bloom-" + v.id),
        };
      },
      partialize: ({ saved }) => ({ saved }),
      merge: (persisted, current) => {
        const stored = (persisted as Partial<Wishlist> | null)?.saved;
        return {
          ...current,
          saved: Array.isArray(stored)
            ? [
                ...new Set(
                  stored
                    .map((id) =>
                      typeof id === "string" ? id.replace(/^contour-/, "bloom-") : id,
                    )
                    .filter((id) => typeof id === "string" && productIds.has(id)),
                ),
              ]
            : [],
        };
      },
    },
  ),
);

type Bag = {
  items: BagItem[];
  add: (id: string) => void;
  adjust: (id: string, delta: 1 | -1) => void;
  remove: (id: string) => void;
  clear: () => void;
};
export const useBag = create<Bag>()(
  persist(
    (set, get) => ({
      items: [],
      add: (id) => {
        const { items } = get();
        const existing = items.find((line) => line.id === id);
        if (existing && existing.quantity >= maximumQuantity) return;
        set({
          items: existing
            ? items.map((line) =>
                line.id === id ? { ...line, quantity: line.quantity + 1 } : line,
              )
            : [...items, { id, quantity: 1 }],
        });
        useShopUi.getState().announceBagAdd();
      },
      adjust: (id, delta) =>
        set(({ items }) => ({
          items: items.map((line) =>
            line.id === id
              ? {
                  ...line,
                  quantity: Math.max(1, Math.min(maximumQuantity, line.quantity + delta)),
                }
              : line,
          ),
        })),
      remove: (id) => set(({ items }) => ({ items: items.filter((line) => line.id !== id) })),
      clear: () => set({ items: [] }),
    }),
    {
      name: "valtier-bag-preview",
      version: 1,
      storage: createJSONStorage(() => window.localStorage),
      skipHydration: true,
      partialize: ({ items }) => ({ items }),
      migrate: (old) => ({ items: restoreBag((old as Partial<Bag> | null)?.items) }),
      merge: (persisted, current) => ({
        ...current,
        items: restoreBag((persisted as Partial<Bag> | null)?.items),
      }),
    },
  ),
);
