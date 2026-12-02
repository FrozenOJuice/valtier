import type { Metadata } from "next";
import { Confirmation } from "@/components/commerce/confirmation";
export const metadata: Metadata = {
  title: "Order confirmation — Valtier",
  description: "Review the confirmation for your simulated Valtier order.",
  robots: { index: false, follow: false },
};
export default function Page() {
  return <Confirmation />;
}
