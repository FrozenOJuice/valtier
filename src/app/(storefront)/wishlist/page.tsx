import type { Metadata } from "next";
import { SelectionPage } from "@/components/commerce/collection";
export const metadata: Metadata = {
  title: "Wishlist — Valtier",
  description: "View the Valtier timepieces saved on this device.",
  robots: { index: false, follow: false },
};
export default function Page() {
  return <SelectionPage mode="wishlist" />;
}
