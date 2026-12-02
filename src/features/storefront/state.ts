"use client";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { contour } from "@/data/contour";
export type Panel = "menu" | "search" | "wishlist" | "bag" | { finish: string };
type Ui = { panel: Panel | null; open: (panel: Panel) => void; close: () => void };
export const useShopUi = create<Ui>((set) => ({
  panel: null,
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
          saved: contour.variants
            .filter((v) => Array.isArray(legacy) && legacy.includes(v.id))
            .map((v) => "contour-" + v.id),
        };
      },
      partialize: ({ saved }) => ({ saved }),
      merge: (persisted, current) => {
        const stored = (persisted as Partial<Wishlist> | null)?.saved;
        return {
          ...current,
          saved: Array.isArray(stored)
            ? [...new Set(stored.filter((id) => typeof id === "string"))]
            : [],
        };
      },
    },
  ),
);
