import { pageMetadata } from "@/lib/site";
import type { Metadata } from "next";
import { connection } from "next/server";
import { catalogueProducts, contourCollection } from "@/data/catalogue";
import { CatalogueLayout } from "@/components/catalogue/catalogue-layout";
export const metadata: Metadata = pageMetadata(
  "/timepieces",
  "Timepieces — Valtier",
  "Discover Valtier automatic timepieces. Compare textured dials, inspect materials and save your favourite watches.",
  contourCollection.products[0]!.views.Front,
);
export default async function Timepieces() {
  await connection();
  return <CatalogueLayout products={catalogueProducts} featured={contourCollection} />;
}
