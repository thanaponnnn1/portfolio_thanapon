import { describe, expect, it } from "vitest";
import {
  clinicSubscription, clipPackages, formatBaht, lowestPrice, getPriceRow, homeStartingPrices, maintenancePlans, priceRangeLabel, priceRows, pricingTerms,
} from "./pricing";
import * as pricing from "./pricing";

// One price per service, set directly by the owner on 2026-10-01. This replaces the
// 3-tier table in docs/sales-website-plan.md §6.
// The "never quote below 30,000" floor from spec §13 was intentionally dropped by the
// owner on 2026-10-01, so there is deliberately no floor test here.
describe("pricing: one price per service (owner decision 2026-10-01)", () => {
  it("has the six service rows with the agreed single prices", () => {
    expect(priceRows.map((row) => [row.id, row.label, row.price])).toEqual([
      ["website", "เว็บไซต์", 10000],
      ["online-store", "ร้านค้าออนไลน์", 20000],
      ["business-system", "ระบบจัดการธุรกิจ", 30000],
      ["clinic-booking", "ระบบนัดหมายคลินิก", 30000],
      ["line-bot", "บอท LINE รับออเดอร์", 15000],
      ["mobile-app", "แอปมือถือ", 20000],
    ]);
  });

  it("no longer exposes tiers or the clinic bundle", () => {
    for (const name of ["tiers", "tierLabels", "recommendedTier", "tierIncludes", "clinicBundle"]) {
      expect(name in pricing).toBe(false);
    }
    for (const row of priceRows) expect(row).not.toHaveProperty("prices");
  });

  it("looks a row up by service id", () => {
    expect(getPriceRow("clinic-booking").price).toBe(30000);
    expect(() => getPriceRow("nope" as never)).toThrow();
  });

  it("has the maintenance plans and the clinic subscription option", () => {
    expect(maintenancePlans.map((plan) => [plan.name, plan.monthly])).toEqual([
      ["Basic", 1500], ["Standard", 3500], ["Pro", 8900],
    ]);
    expect(clinicSubscription).toEqual({ setup: 20000, monthly: 3500 });
  });

  it("prices AI clips without lowering the website starting price (owner decision 2026-12-24)", () => {
    expect(clipPackages.map((item) => [item.price, item.unit])).toEqual([[200, "คลิป"], [500, "ชุด"]]);
    expect(lowestPrice()).toBe(10000);
  });

  it("lists the five terms", () => {
    expect(pricingTerms).toHaveLength(5);
    expect(pricingTerms.join(" ")).toContain("มัดจำ 40%");
    expect(pricingTerms.join(" ")).toContain("ไม่เกิน 2 โปรเจกต์");
  });

  it("derives the home page starting prices from each service price", () => {
    for (const item of homeStartingPrices) expect(item.from).toBe(getPriceRow(item.serviceId).price);
    expect(homeStartingPrices.map((item) => item.from)).toEqual([10000, 30000, 30000, 20000]);
    expect(homeStartingPrices.map((item) => item.serviceId)).toEqual(["website", "business-system", "clinic-booking", "mobile-app"]);
  });

  it("formats baht the way Thai owners read it", () => {
    expect(formatBaht(150000)).toBe("150,000");
    expect(priceRangeLabel()).toBe("฿10,000-฿30,000");
  });
});
