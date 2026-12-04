"use client";
import { create } from "zustand";
import { bloom, type VariantId } from "../../data/bloom";
type Selection = { selected: VariantId; select: (id: VariantId) => void };
export const useSelection = create<Selection>((set) => ({
  selected: bloom.variants[0].id,
  select: (selected) => set({ selected }),
}));
