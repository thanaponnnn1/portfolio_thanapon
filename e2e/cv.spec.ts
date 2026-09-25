import { expect, test } from "@playwright/test";

test("/cv renders the English portfolio and is hidden from search", async ({ page, request }) => {
  const response = await request.get("/cv");
  expect(response.status()).toBe(200);
  expect(response.headers()["x-robots-tag"]).toContain("noindex");

  await page.goto("/cv");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await expect(page.locator('[lang="en"].theme-cyber')).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("THANAPON");
});

test("sitemap never lists /cv", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  expect(xml).not.toContain("/cv");
});
