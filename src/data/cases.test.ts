import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { caseStudies, featuredCases, publishedCases } from "./cases";

describe("case studies follow spec §5", () => {
  it("features the agreed cases in the agreed order (user decision 2026-12-18)", () => {
    expect(featuredCases.map((c) => c.slug)).toEqual([
      "home-inspection-report", "dental-clinic-website", "clinic-booking-system", "used-car-dealer", "online-store",
    ]);
  });

  it.each(caseStudies.filter((c) => c.published))("$slug has the full structure", (study) => {
    expect(study.work.length).toBeGreaterThanOrEqual(3);
    expect(study.work.length).toBeLessThanOrEqual(5);
    expect(study.images.length).toBeGreaterThanOrEqual(3);
    expect(study.images.length).toBeLessThanOrEqual(6);
    if (study.hasBackOffice) expect(study.images.some((image) => image.side === "back")).toBe(true);
    for (const image of study.images) {
      expect(image.alt.trim()).not.toBe("");
      expect(image.caption.trim()).not.toBe("");
      expect(existsSync(join(process.cwd(), "public", image.src)), image.src).toBe(true);
    }
    for (const metric of study.metrics) expect(metric.source.trim()).not.toBe("");
  });

  it("never dresses a demo up as a client", () => {
    for (const study of caseStudies.filter((c) => c.kind === "demo")) {
      expect(study.business.clientName).toBeUndefined();
      expect(study.result).toContain("ระบบตัวอย่าง");
    }
  });

  it("has unique slugs", () => {
    expect(new Set(caseStudies.map((c) => c.slug)).size).toBe(caseStudies.length);
    expect(publishedCases.every((c) => c.published)).toBe(true);
  });
});
