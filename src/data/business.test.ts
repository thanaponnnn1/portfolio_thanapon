import { describe, expect, it } from "vitest";
import { business } from "./business";

describe("business config", () => {
  it("has every user-supplied field filled in", () => {
    for (const [key, value] of Object.entries(business)) {
      if (key === "testimonial") continue; // optional (I-13)
      expect(String(value).trim(), key).not.toBe("");
    }
  });

  it("never carries job-hunting details onto the sales site", () => {
    const text = JSON.stringify(business);
    for (const banned of ["kkumail", "Backend Developer", "GPA"]) expect(text).not.toContain(banned);
  });

  it("links LINE to a real LINE account", () => {
    // An OA id starts with "@"; a personal id (used until the OA exists) must not.
    expect(business.lineId.startsWith("@")).toBe(business.lineIsOfficial);
    expect(business.lineUrl).toMatch(/^https:\/\/(lin\.ee|line\.me)\//);
    expect(business.phoneHref).toBe("tel:+66630326643");
  });
});
