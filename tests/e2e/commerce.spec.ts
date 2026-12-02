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
  await page.goto("/timepieces?q=midnight");
  await page.getByRole("link", { name: /Explore Contour Midnight/ }).click();
  await page.locator(".purchase-actions").getByRole("button", { name: "Add to bag" }).click();
  await page.getByRole("link", { name: "View shopping bag" }).click();
  const increase = page.getByRole("button", { name: "Increase Contour Midnight quantity" });
  await increase.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(".grand-total dd")).toHaveText("CAD $7,245.00");
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Open shopping bag, 2 timepieces" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Continue to checkout" }).click();
  await page.getByRole("button", { name: "Continue to address" }).click();
  await expect(page.getByLabel("Full name")).toBeFocused();
  await expect(page.getByText("Enter a full name.")).toBeVisible();
  await page.getByLabel("Full name").fill("Avery Demonstration");
  await page.getByLabel("Email address").fill("avery-demo@example.test");
  await page.getByRole("button", { name: "Continue to address" }).click();
  await page.getByLabel("Street address").fill("27 Fictional Avenue");
  await page.getByLabel("City", { exact: true }).fill("Calgary");
  await page.getByLabel("Province or territory").selectOption("AB");
  await page.getByLabel("Postal code").fill("invalid");
  await page.getByRole("button", { name: "Continue to delivery" }).click();
  await expect(page.getByLabel("Postal code")).toHaveAttribute("aria-invalid", "true");
  await page.getByLabel("Postal code").fill("T2P 1A1");
  await page.getByRole("button", { name: "Continue to delivery" }).click();
  await page.getByRole("radio", { name: /Express delivery/ }).check();
  await expect(page.locator(".grand-total dd")).toHaveText("CAD $7,271.25");
  await page.goBack();
  await expect(page.getByLabel("Street address")).toHaveValue("27 Fictional Avenue");
  await page.goForward();
  await expect(page.getByRole("radio", { name: /Express delivery/ })).toBeChecked();
  await page.getByRole("button", { name: "Continue to payment" }).click();
  await page.getByRole("button", { name: "Continue to review" }).click();
  await expect(page.getByRole("checkbox")).toBeFocused();
  await page.keyboard.press("Space");
  await page.getByRole("button", { name: "Continue to review" }).click();
  await expect(page.getByRole("heading", { name: "Review your order" })).toBeFocused();
  await expect(page.locator(".review-details")).toContainText("avery-demo@example.test");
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
  const reference = await page.getByText(/^VLT-[A-F0-9]{12}$/).innerText();
  await expect(page.locator(".grand-total dd")).toHaveText("CAD $7,271.25");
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
  await accessible(page);
  const second = await context.newPage();
  await second.goto("/");
  await page.getByRole("button", { name: "Increase Contour Ivory quantity" }).click();
  await expect(
    second.getByRole("button", { name: "Open shopping bag, 3 timepieces" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Decrease Contour Ivory quantity" }).click();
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
  await expect(page.getByRole("link", { name: "Contour Ivory", exact: true })).toHaveAttribute(
    "href",
    "/timepieces/contour-ivory",
  );
  await page.getByRole("button", { name: "Add to bag" }).click();
  await expect(
    second.getByRole("button", { name: "Open shopping bag, 2 timepieces" }),
  ).toBeVisible();
  await accessible(page);
  await page.getByRole("button", { name: "Remove Contour Ivory from wishlist" }).click();
  await expect(page.getByRole("heading", { name: "Your wishlist is empty." })).toBeVisible();
  await page.getByRole("link", { name: "Shopping bag", exact: true }).click();
  await page.getByRole("button", { name: "Remove Contour Ivory from bag" }).click();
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
  await page.getByRole("button", { name: "Continue to address" }).click();
  await expect(page).toHaveURL(/step=address$/);
  await page.reload();
  await expect(page.getByLabel("Full name")).toHaveValue("");
  await expect(page).toHaveURL(/\/checkout$/);
});
