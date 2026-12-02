"use client";
import { create } from "zustand";
import { contour, type VariantId } from "../../data/contour";
type Selection = { selected: VariantId; select: (id: VariantId) => void };
export const useSelection = create<Selection>((set) => ({
  selected: contour.variants[0].id,
  select: (selected) => set({ selected }),
}));
