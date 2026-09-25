import { expect, test } from "@playwright/test";

test("home has the sales shell and no link to /cv", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "th");
  const line = page.locator('a[data-umami-event="line-click"]');
  // The header's LINE button is hidden below the md breakpoint (mobile shows
  // a hamburger menu instead), so check visibility via the :visible
  // pseudo-class rather than assuming DOM order gives a visible one first.
  await expect(page.locator('a[data-umami-event="line-click"]:visible').first()).toBeVisible();
  expect(await line.count()).toBeGreaterThanOrEqual(2); // header or float
  await expect(page.locator('a[href^="tel:"]').first()).toBeAttached();
  await expect(page.locator('a[href^="/cv"]')).toHaveCount(0);
  // toContainText reads innerText, which is always empty for a <script> tag
  // (it's never rendered); read textContent directly instead.
  const jsonLd = await page.locator('script[type="application/ld+json"]').textContent();
  expect(jsonLd).toContain("ProfessionalService");
});
