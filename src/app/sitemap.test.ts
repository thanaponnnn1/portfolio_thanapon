import { describe, expect, it } from "vitest";
import { publishedCases } from "@/data/cases";
import { siteUrl } from "@/lib/site";
import robots from "./robots";
import sitemap from "./sitemap";

describe("sitemap and robots", () => {
  it("lists every sales page and published case, and never /cv", () => {
    const urls = sitemap().map((entry) => new URL(entry.url).pathname);
    expect(urls).toEqual(expect.arrayContaining(["/", "/services", "/work", "/pricing", "/contact", ...publishedCases.map((c) => `/work/${c.slug}`)]));
    expect(sitemap()[0].url).toBe(siteUrl);
    expect(urls.some((path) => path.startsWith("/cv"))).toBe(false);
  });

  it("does not block /cv (so its noindex is seen) or AI crawlers (spec §14)", () => {
    const rules = [robots().rules].flat();
    const disallowed = rules.flatMap((rule) => [rule.disallow ?? []].flat());
    expect(disallowed).toEqual(["/api/"]);
    expect(rules.every((rule) => rule.userAgent === "*")).toBe(true);
  });
});
