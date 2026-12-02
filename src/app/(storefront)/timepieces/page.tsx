import type { Metadata } from "next";
import { connection } from "next/server";
import { catalogueProducts, contourCollection } from "@/data/catalogue";
import { CatalogueLayout } from "@/components/catalogue/catalogue-layout";
export const metadata: Metadata = {
  title: "Timepieces — Valtier",
  description:
    "Discover Valtier automatic timepieces. Compare textured dials, inspect materials and save your favourite watches.",
};
export default async function Timepieces() {
  await connection();
  return <CatalogueLayout products={catalogueProducts} featured={contourCollection} />;
}
