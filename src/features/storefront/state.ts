"use client";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { contour, type VariantId } from "@/data/contour";
export type Panel = "menu" | "search" | "wishlist" | "bag" | { finish: VariantId };
type Ui = { panel: Panel | null; open: (panel: Panel) => void; close: () => void };
export const useShopUi = create<Ui>((set) => ({
  panel: null,
  open: (panel) => set({ panel }),
  close: () => set({ panel: null }),
}));

type Wishlist = { saved: VariantId[]; toggle: (id: VariantId) => void };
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
      partialize: ({ saved }) => ({ saved }),
      merge: (persisted, current) => {
        const stored = (persisted as Partial<Wishlist> | null)?.saved;
        return {
          ...current,
          saved: contour.variants
            .map((v) => v.id)
            .filter((id) => Array.isArray(stored) && stored.includes(id)),
        };
      },
    },
  ),
);
