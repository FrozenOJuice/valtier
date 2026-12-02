import type { Metadata } from "next";
import { SelectionPage } from "@/components/commerce/collection";
export const metadata: Metadata = {
  title: "Shopping bag — Valtier",
  robots: { index: false, follow: false },
};
export default function Page() {
  return <SelectionPage mode="bag" />;
}
