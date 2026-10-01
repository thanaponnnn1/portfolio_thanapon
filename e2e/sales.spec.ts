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

test("every published case page follows the spec §5 structure", async ({ page }) => {
  await page.goto("/work");
  const links = await page.locator("main a[href^='/work/']").evaluateAll((els) => els.map((el) => el.getAttribute("href")));
  expect(links.length).toBeGreaterThanOrEqual(4);

  for (const href of links) {
    await page.goto(href!);
    for (const heading of ["ธุรกิจ", "ปัญหาก่อนทำ", "สิ่งที่ทำ", "ผลลัพธ์"]) {
      await expect(page.getByRole("heading", { name: heading })).toBeVisible();
    }
    expect(await page.locator("main figure img").count()).toBeGreaterThanOrEqual(3);
    await expect(page.locator('main a[data-umami-event="line-click"]').first()).toBeVisible();
  }
});

test("demo case says it is a demo and offers the demo", async ({ page }) => {
  await page.goto("/work/clinic-booking-system");
  await expect(page.getByText("ระบบตัวอย่าง").first()).toBeVisible();
  await expect(page.getByRole("link", { name: "ขอลองเดโม ทาง LINE" })).toBeVisible();
});

test("unknown case slug is a 404", async ({ request }) => {
  expect((await request.get("/work/nope")).status()).toBe(404);
});

test("pricing shows the full table, terms and FAQ schema", async ({ page }) => {
  await page.goto("/pricing");
  const table = page.getByRole("table");
  for (const value of ["30,000", "70,000", "150,000+", "600,000+"]) await expect(table).toContainText(value);
  await expect(page.getByText("แนะนำ").first()).toBeVisible();
  for (const term of ["มัดจำ 40% เริ่มงาน", "รับประกัน 90 วัน", "รับงานพร้อมกันไม่เกิน 2 โปรเจกต์"]) await expect(page.getByText(term, { exact: true })).toBeVisible();
  // Playwright's hasText ignores <script> content, and the layout also emits a
  // business ld+json, so read every script's textContent and count FAQPage.
  const scripts = await page.locator('script[type="application/ld+json"]').evaluateAll((els) => els.map((el) => el.textContent ?? ""));
  expect(scripts.filter((text) => text.includes("FAQPage"))).toHaveLength(1);
});

test("services has one anchored section per keyword with a price", async ({ page }) => {
  await page.goto("/services");
  for (const id of ["clinic-website", "booking-system", "back-office", "line-bot", "mobile-app"]) {
    await expect(page.locator(`#${id} h2`)).toBeVisible();
    await expect(page.locator(`#${id}`)).toContainText("เริ่มต้น");
  }
});

test("contact form submits and confirms", async ({ page }) => {
  await page.route("**/api/contact", (route) => route.fulfill({ status: 200, json: { ok: true } }));
  await page.goto("/contact");
  await page.getByLabel("ชื่อ", { exact: true }).fill("หมอเอ");
  await page.getByLabel("เบอร์โทร LINE ID หรืออีเมล").fill("0812345678");
  await page.getByRole("button", { name: "ส่งข้อความ" }).click();
  await expect(page.getByRole("status")).toContainText("ได้รับข้อความแล้ว");
});

const SALES_ROUTES = ["/", "/services", "/work", "/pricing", "/contact", "/work/dental-clinic-website"];

for (const route of SALES_ROUTES) {
  test(`${route} has Thai title, description, canonical and an OG image`, async ({ page, request }) => {
    await page.goto(route);
    expect(await page.title()).toMatch(/[฀-๿]/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /[฀-๿]/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /.+/);
    const og = await page.locator('meta[property="og:image"]').getAttribute("content");
    expect(og).toBeTruthy();
    const image = await request.get(new URL(og!).pathname);
    expect(image.status()).toBe(200);
    expect(image.headers()["content-type"]).toBe("image/png");
  });
}
