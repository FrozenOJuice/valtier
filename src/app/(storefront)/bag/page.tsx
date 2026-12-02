import type { Metadata } from "next";
import { SelectionPage } from "@/components/commerce/collection";
export const metadata: Metadata = {
  title: "Shopping bag — Valtier",
  description: "Review your selected watches and simulated order totals.",
  robots: { index: false, follow: false },
};
export default function Page() {
  return <SelectionPage mode="bag" />;
}
