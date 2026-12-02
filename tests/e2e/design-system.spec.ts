import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { showDesignSystem } from "../../src/lib/deployment";

test.skip(!showDesignSystem, "Component specimens run in local review builds.");

test("review the foundations and copy a colour", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/design-system");
  await expect(page).toHaveURL(/\/design-system$/);
  await expect(page.getByRole("heading", { name: "Time, refined." })).toBeVisible();
  await page.getByRole("button", { name: /Copy Bronze.*#918477/ }).click();
  await expect(page.getByText("Bronze copied · #918477")).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("#918477");
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
  ).toBe(true);
});

test("selected dial appears in the keyboard-accessible details dialog", async ({ page }) => {
  await page.goto("/design-system");
  await page.getByRole("link", { name: "Collection", exact: true }).click();
  await page.getByRole("radio", { name: "Verdant" }).check();
  await page.getByRole("link", { name: "Components", exact: true }).click();
  const trigger = page.getByRole("button", { name: "Preview details" });
  await trigger.click();
  const details = page.getByRole("dialog", { name: "Contour Verdant" });
  await expect(details).toBeVisible();
  await expect(details.getByText("CAD $3,450")).toBeVisible();
  await expect(details.getByText("100 m")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(details).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("form reports errors and confirms a valid address with reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/design-system#components");
  const field = page.getByRole("textbox", { name: "Email address" });
  const validate = page.getByRole("button", { name: "Validate email" });
  await field.fill("invalid");
  await validate.click();
  await expect(field).toHaveAttribute("aria-invalid", "true");
  await expect(page.locator("form").getByRole("alert")).toHaveText(
    "Enter a valid email address.",
  );
  await field.fill("review@example.com");
  await validate.click();
  await expect(page.getByText("Valid email format.")).toBeVisible();
});

test("preview passes automated WCAG checks", async ({ page }) => {
  await page.goto("/design-system");
  await page.evaluate(() => document.fonts.ready);
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(results.violations).toEqual([]);
});
