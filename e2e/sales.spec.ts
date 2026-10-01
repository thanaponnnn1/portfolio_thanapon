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

test("home answers the five questions in order (spec §1)", async ({ page }) => {
  await page.goto("/");
  const h1 = page.getByRole("heading", { level: 1 });
  await expect(h1).toHaveText("ทำเว็บไซต์และระบบนัดหมายให้คลินิกและร้านค้า");
  await expect(page.getByText("ให้คนไข้จองเองได้ ระบบเตือนนัดเอง และเจ้าของเห็นตัวเลขทั้งร้านในหน้าเดียว")).toBeVisible();

  const order = ["#problems", "#work", "#prices", "#process", "#why", "#trust", "#free-check"];
  const tops = await Promise.all(order.map((id) => page.locator(id).evaluate((el) => el.getBoundingClientRect().top)));
  expect([...tops].sort((a, b) => a - b)).toEqual(tops);

  // Prices are on the home page, no click needed (spec §10).
  for (const price of ["30,000", "60,000", "120,000", "250,000"]) await expect(page.locator("#prices")).toContainText(price);
  const cards = page.locator("#work a[href^='/work/']");
  await expect(cards.first()).toHaveAttribute("href", "/work/dental-clinic-website");
});
