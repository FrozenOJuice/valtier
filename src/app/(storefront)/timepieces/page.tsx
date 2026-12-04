import { pageMetadata } from "@/lib/site";
import type { Metadata } from "next";
import { connection } from "next/server";
import { activeCatalogueProducts } from "@/data/catalogue";
import { CatalogueLayout } from "@/components/catalogue/catalogue-layout";
export const metadata: Metadata = pageMetadata(
  "/timepieces",
  "Watches — Valtier",
  "Discover Valtier automatic timepieces. Compare textured dials, inspect materials and save your favourite watches.",
  activeCatalogueProducts[0]!.views.Front,
);
export default async function Timepieces() {
  await connection();
  return <CatalogueLayout products={activeCatalogueProducts} />;
}
