import { z } from "zod/mini";
import { type DeliveryMethod } from "./bag";

export const provinces = {
  AB: "Alberta",
  BC: "British Columbia",
  MB: "Manitoba",
  NB: "New Brunswick",
  NL: "Newfoundland and Labrador",
  NS: "Nova Scotia",
  NT: "Northwest Territories",
  NU: "Nunavut",
  ON: "Ontario",
  PE: "Prince Edward Island",
  QC: "Quebec",
  SK: "Saskatchewan",
  YT: "Yukon",
} as const;
const required = (label: string) =>
  z
    .string()
    .check(
      z.trim(),
      z.minLength(1, "Enter " + label + "."),
      z.maxLength(160, "Use 160 characters or fewer."),
    );
export const checkoutSchema = z.object({
  name: required("a full name"),
  email: z.pipe(
    z.string().check(z.trim(), z.maxLength(254, "Use 254 characters or fewer.")),
    z.email("Enter a valid email address."),
  ),
  address: required("a street address"),
  apartment: z.string().check(z.trim(), z.maxLength(100, "Use 100 characters or fewer.")),
  city: required("a city"),
  province: z
    .string()
    .check(
      z.refine((value) => Object.hasOwn(provinces, value), "Select a province or territory."),
    ),
  postal: z
    .string()
    .check(
      z.trim(),
      z.regex(
        /^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTVWXYZ] ?\d[ABCEGHJ-NPRSTVWXYZ]\d$/i,
        "Enter a Canadian postal code, such as T2P 1A1.",
      ),
    ),
  delivery: z.enum(["standard", "express"]),
  payment: z
    .boolean()
    .check(z.refine((value) => value, "Select the demo payment method to continue.")),
});
export type CheckoutFields = z.infer<typeof checkoutSchema>;
export const steps = ["Details", "Review"] as const;
export const initialFields: CheckoutFields = {
  name: "",
  email: "",
  address: "",
  apartment: "",
  city: "",
  province: "",
  postal: "",
  delivery: "standard",
  payment: false,
};

export const demoContactDetails: Omit<CheckoutFields, "delivery" | "payment"> = {
  name: "Alex Example",
  email: "alex@example.test",
  address: "42 Fictional Avenue",
  apartment: "",
  city: "Calgary",
  province: "AB",
  postal: "T2P 1A1",
};

const receiptSchema = z.object({
  reference: z.string().check(z.regex(/^VLT-[A-F0-9]{12}$/)),
  count: z.int().check(z.positive()),
  total: z.int().check(z.positive()),
  delivery: z.enum(["standard", "express"]),
});
export type Receipt = z.infer<typeof receiptSchema>;
let recentReceipt: Receipt | null = null;
const receiptKey = "valtier-demo-receipt";
export function issueReceipt(count: number, total: number, delivery: DeliveryMethod) {
  const reference =
    "VLT-" + crypto.randomUUID().replaceAll("-", "").slice(0, 12).toUpperCase();
  recentReceipt = { reference, count, total, delivery };
  try {
    sessionStorage.setItem(receiptKey, JSON.stringify(recentReceipt));
  } catch {
    /* The confirmation is still available in this tab's memory. */
  }
}
export function readReceipt() {
  if (recentReceipt) return recentReceipt;
  try {
    const parsed = receiptSchema.safeParse(
      JSON.parse(sessionStorage.getItem(receiptKey) ?? "null"),
    );
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}
