import { expect, it } from "vitest";
import { totals, bagLines } from "./bag";
import { restoreBag, maximumQuantity } from "./selection";
import { checkoutSchema, initialFields } from "./checkout";
it("restores legacy items and rejects corrupt or discontinued lines", () => {
  expect(
    restoreBag([
      "contour-ivory",
      "contour-ivory",
      null,
      { id: "contour-verdant", quantity: 500 },
      { id: "old-watch", quantity: 1 },
      { id: "contour-midnight", quantity: 1.5 },
    ]),
  ).toEqual([
    { id: "contour-ivory", quantity: 1 },
    { id: "contour-verdant", quantity: maximumQuantity },
  ]);
  expect(restoreBag({})).toEqual([]);
});
it("calculates demo charges in integer cents from catalogue prices and quantity", () => {
  const lines = bagLines([{ id: "contour-midnight", quantity: 2 }]);
  expect(totals(lines)).toEqual({
    count: 2,
    subtotal: 690000,
    delivery: 0,
    tax: 34500,
    total: 724500,
  });
  expect(totals(lines, "express")).toEqual({
    count: 2,
    subtotal: 690000,
    delivery: 2500,
    tax: 34625,
    total: 727125,
  });
  expect(totals([], "express").total).toBe(0);
});
it("validates Canadian shipping and requires demo payment selection", () => {
  const draft = {
    ...initialFields,
    name: "Sample Guest",
    email: "guest@example.test",
    address: "1 Demo Lane",
    city: "Calgary",
    province: "AB",
    postal: "t2p1a1",
    payment: true,
  };
  expect(checkoutSchema.safeParse(draft).success).toBe(true);
  for (const invalid of [
    { email: "invalid" },
    { name: "  " },
    { postal: "00000" },
    { province: "constructor" },
    { delivery: "overnight" },
    { payment: false },
  ])
    expect(checkoutSchema.safeParse({ ...draft, ...invalid }).success).toBe(false);
});
