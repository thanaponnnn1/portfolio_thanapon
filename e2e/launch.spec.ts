import { expect, test } from "@playwright/test";

const SALES_ROUTES = [
  "/",
  "/services",
  "/work",
  "/pricing",
  "/contact",
  "/work/dental-clinic-website",
  "/work/clinic-booking-system",
  "/work/used-car-dealer",
  "/work/online-store",
];

for (const route of SALES_ROUTES) {
  test(`${route} passes the launch checklist`, async ({ page }) => {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);

    // No horizontal scroll on phones.
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);

    // No job-hunting words on a sales page. Word boundaries, so a hash or a
    // longer word that merely contains "GPA" cannot fail the check.
    const html = await page.content();
    for (const banned of [/\bBackend Developer\b/, /\bGPA\b/, /kkumail/i]) expect(html).not.toMatch(banned);
    await expect(page.locator('a[href^="/cv"]')).toHaveCount(0);

    // The LINE button is always one tap away.
    await expect(page.locator('a[data-umami-event="line-click"]').last()).toBeInViewport();
    await expect(page.locator('a[href^="tel:"]').first()).toBeAttached();
  });
}

test("the case lightbox focuses its close button and returns focus to the screenshot", async ({ page }) => {
  await page.goto("/work/dental-clinic-website");
  const opener = page.getByRole("button", { name: /^ขยายรูป/ }).first();
  await opener.click();

  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(page.getByRole("button", { name: "ปิด", exact: true })).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(opener).toBeFocused();
});
