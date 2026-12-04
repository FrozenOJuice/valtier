import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

async function savedBag(page: Page) {
  await page.goto("/bag");
  await page.evaluate(() =>
    localStorage.setItem(
      "valtier-bag-preview",
      JSON.stringify({ state: { items: ["contour-ivory", "contour-verdant"] }, version: 0 }),
    ),
  );
  await page.reload();
}
async function accessible(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) }))).toEqual(
    [],
  );
}
test("discovery to confirmation with validation, history, demo totals and private form data", async ({
  page,
}) => {
  test.slow(); // Exercises the complete guest order, including axe and history navigation.
  const requests: string[] = [];
  page.on("request", (r) =>
    requests.push(r.method() + " " + r.url() + " " + (r.postData() || "")),
  );
  await page.goto("/timepieces?q=amaranth");
  await page.getByRole("link", { name: /Explore Bloom Amaranth/ }).click();
  await page.locator(".purchase-actions").getByRole("button", { name: "Add to bag" }).click();
  await page.getByRole("link", { name: "View shopping bag" }).click();
  const increase = page.getByRole("button", { name: "Increase Bloom Amaranth quantity" });
  await increase.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(".grand-total dd")).toHaveText("CAD $7,245.00");
  await page.reload();
  await expect(page.getByRole("link", { name: "Shopping bag, 2 timepieces" })).toBeVisible();
  await page.goto("/collections/aperture");
  await page.getByRole("button", { name: "Dial detail", exact: true }).click();
  await page.getByRole("link", { name: "Shop Aperture Nocturne" }).click();
  await page.locator(".purchase-actions").getByRole("button", { name: "Add to bag" }).click();
  await page.getByRole("link", { name: "View shopping bag" }).click();
  await expect(page.getByRole("main")).toContainText("Aperture Nocturne");
  await page.getByRole("link", { name: "Continue to checkout" }).click();
  await page.getByRole("button", { name: "Continue to review" }).click();
  await expect(page.getByLabel("Full name")).toBeFocused();
  await expect(page.getByText("Enter a full name.")).toBeVisible();
  await page.getByLabel("Full name").fill("Avery Demonstration");
  await page.getByLabel("Email address").fill("avery-demo@example.test");
  await page.getByLabel("Street address").fill("27 Fictional Avenue");
  await page.getByLabel("City", { exact: true }).fill("Calgary");
  const province = page.getByRole("combobox", { name: "Province or territory" });
  await page.getByLabel("Postal code").fill("T2P 1A1");
  await page.getByRole("button", { name: "Continue to review" }).click();
  await expect(province).toBeFocused();
  await province.click();
  await page.getByRole("option", { name: "Alberta", exact: true }).click();
  await page.getByLabel("Postal code").fill("invalid");
  await page.getByRole("button", { name: "Continue to review" }).click();
  await expect(page.getByLabel("Postal code")).toHaveAttribute("aria-invalid", "true");
  await page.getByLabel("Postal code").fill("T2P 1A1");
  await page.getByRole("button", { name: "Continue to review" }).click();
  await page.getByRole("radio", { name: /Express delivery/ }).check();
  await expect(page.locator(".grand-total dd")).toHaveText("CAD $26,696.25");
  await page.getByRole("button", { name: "Continue to review" }).click();
  await expect(page.getByRole("checkbox")).toBeFocused();
  await page.keyboard.press("Space");
  await page.getByRole("button", { name: "Continue to review" }).click();
  await expect(
    page.getByRole("heading", { name: "Review your order", level: 1 }),
  ).toBeFocused();
  await expect(page.locator(".checkout-progress [aria-current='step']")).toContainText(
    "Review",
  );
  await expect(page.locator(".review-details")).toContainText("avery-demo@example.test");
  await page.getByRole("button", { name: "Edit details", exact: true }).click();
  await expect(page.getByLabel("Street address")).toHaveValue("27 Fictional Avenue");
  await page.goBack();
  await expect(page.getByRole("heading", { name: "Review your order" })).toBeVisible();
  await page.goBack();
  await expect(page.getByLabel("Street address")).toHaveValue("27 Fictional Avenue");
  await expect(page.getByRole("radio", { name: /Express delivery/ })).toBeChecked();
  await page.goForward();
  await expect(page.getByRole("heading", { name: "Review your order" })).toBeVisible();
  await accessible(page);
  const storage = () =>
    page.evaluate(() => JSON.stringify([localStorage, sessionStorage, history.state]));
  const storedDuring = await storage();
  const place = page.getByRole("button", { name: "Place demo order" });
  await place.evaluate((button: HTMLButtonElement) => {
    button.click();
    button.click();
  });
  await expect(page).toHaveURL(/checkout\/confirmation$/);
  await expect(page.getByRole("heading", { name: "Order confirmed", level: 1 })).toBeFocused();
  const reference = await page.getByText(/^VLT-[A-F0-9]{12}$/).innerText();
  await expect(page.locator(".grand-total dd")).toHaveText("CAD $26,696.25");
  await accessible(page);
  await page.reload();
  await expect(page.getByText(reference)).toBeVisible();
  await page.goBack();
  await expect(page.getByRole("heading", { name: "Your bag is empty." })).toBeVisible();
  const serialized = storedDuring + (await storage()) + decodeURIComponent(requests.join(" "));
  for (const value of [
    "Avery Demonstration",
    "avery-demo@example.test",
    "27 Fictional Avenue",
    "T2P 1A1",
  ])
    expect(serialized).not.toContain(value);
  expect(requests.filter((request) => request.startsWith("POST "))).toEqual([]);
});
test("legacy bag migration, wishlist transfers, removal and synchronized counts", async ({
  page,
  context,
}) => {
  await savedBag(page);
  await expect(page.locator(".selection-item")).toHaveCount(2);
  await expect(page.locator(".transaction-title")).toHaveText("Shopping bag");
  await expect(page.locator(".summary-heading")).toHaveText("Order summary");
  await accessible(page);
  const second = await context.newPage();
  await second.goto("/");
  await page.getByRole("button", { name: "Increase Bloom Ivory quantity" }).click();
  await expect(page.locator(".selection-notice")).toBeEmpty();
  await expect(page.getByRole("group", { name: "Bloom Ivory quantity" })).toContainText(
    "Bloom Ivory quantity: 2",
  );
  await expect(page.locator(".bag-card-total").first()).toContainText("CAD $6,900.00");
  await expect(second.getByRole("link", { name: "Shopping bag, 3 timepieces" })).toBeVisible();
  await page.getByRole("button", { name: "Decrease Bloom Ivory quantity" }).click();
  await page
    .locator(".selection-item")
    .first()
    .getByRole("button", { name: "Move to wishlist" })
    .click();
  await page
    .getByRole("navigation", { name: "Your selections" })
    .getByRole("link", { name: "Wishlist" })
    .click();
  await expect(page).toHaveURL(/\/wishlist$/);
  await page.reload();
  await expect(page.getByRole("link", { name: "Bloom Ivory", exact: true })).toHaveAttribute(
    "href",
    "/timepieces/bloom-ivory",
  );
  await page.getByRole("button", { name: "Add to bag" }).click();
  await expect(second.getByRole("link", { name: "Shopping bag, 2 timepieces" })).toBeVisible();
  await accessible(page);
  await page.getByRole("button", { name: "Remove Bloom Ivory from wishlist" }).click();
  await expect(page.getByRole("heading", { name: "Your wishlist is empty." })).toBeVisible();
  await page
    .getByRole("navigation", { name: "Your selections" })
    .getByRole("link", { name: /Shopping bag/ })
    .click();
  await page.getByRole("button", { name: "Remove Bloom Ivory from bag" }).click();
  await expect(page.locator(".selection-notice")).toHaveClass(/\bsr-only\b/);
  await expect(page.locator(".selection-notice")).toHaveText("Bloom Ivory removed from bag.");
  await expect(page.locator(".grand-total dd")).toHaveText("CAD $3,622.50");
});
test("guards empty, skipped and refreshed checkout steps", async ({ page }) => {
  await page.goto("/checkout/confirmation");
  await expect(page.getByRole("heading", { name: "No completed order" })).toBeVisible();
  await page.goto("/checkout?step=review");
  await expect(page.getByRole("heading", { name: "Your bag is empty." })).toBeVisible();
  await savedBag(page);
  await page.goto("/checkout?step=review");
  await expect(page).toHaveURL(/\/checkout$/);
  await page.getByLabel("Full name").fill("Fictional Guest");
  await page.getByLabel("Email address").fill("sample@example.test");
  await page.getByRole("button", { name: "Continue to review" }).click();
  await expect(page.getByLabel("Street address")).toBeFocused();
  await page.reload();
  await expect(page.getByLabel("Full name")).toHaveValue("");
  await expect(page).toHaveURL(/\/checkout$/);
  await expect(page.getByRole("link", { name: "Back to bag" })).toHaveAttribute(
    "href",
    "/bag",
  );
  await page.getByRole("radio", { name: /Express delivery/ }).check();
  await expect(page.locator("#guest-checkout")).toHaveAttribute("autocomplete", "off");
  await expect(page.getByLabel("Street address")).toHaveAttribute("autocomplete", "off");
  await page.getByRole("button", { name: "Fill demo details" }).click();
  await expect(page.getByLabel("Full name")).toHaveValue("Alex Example");
  await expect(page.getByLabel("Email address")).toHaveValue("alex@example.test");
  await expect(page.getByRole("combobox", { name: "Province or territory" })).toHaveText(
    "Alberta",
  );
  await expect(page.getByRole("radio", { name: /Express delivery/ })).toBeChecked();
  await expect(page.getByRole("checkbox")).not.toBeChecked();
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Continue to review" }).click();
  await expect(page.getByRole("heading", { name: "Review your order" })).toBeFocused();
  await expect(page.locator(".review-details")).toContainText("42 Fictional Avenue");
});
