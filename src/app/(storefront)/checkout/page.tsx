import type { Metadata } from "next";
import { Suspense } from "react";
import { Checkout } from "@/components/commerce/checkout";
export const metadata: Metadata = {
  title: "Guest checkout — Valtier",
  description: "Complete a fictional guest order using the Valtier demo payment method.",
  robots: { index: false, follow: false },
};
export default function Page() {
  return (
    <Suspense
      fallback={
        <main id="main-content" className="transaction-frame">
          Loading checkout…
        </main>
      }
    >
      <Checkout />
    </Suspense>
  );
}
