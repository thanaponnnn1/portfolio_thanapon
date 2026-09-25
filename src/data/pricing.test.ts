import { describe, expect, it } from "vitest";
import {
  clinicSubscription, formatBaht, getPriceRow, homeStartingPrices, maintenancePlans, priceRangeLabel, priceRows, pricingTerms,
} from "./pricing";

describe("pricing matches docs/sales-website-plan.md §6", () => {
  it("has the six service rows with the agreed prices", () => {
    expect(priceRows.map((row) => [row.id, row.prices.starter, row.prices.standard, row.prices.pro])).toEqual([
      ["website", 30000, 70000, 150000],
      ["online-store", 80000, 150000, 250000],
      ["business-system", 60000, 150000, 280000],
      ["clinic-booking", 120000, 200000, 400000],
      ["line-bot", 35000, 60000, 80000],
      ["mobile-app", 250000, 400000, 600000],
    ]);
  });

  it("has the maintenance plans and the clinic subscription option", () => {
    expect(maintenancePlans.map((plan) => [plan.name, plan.monthly])).toEqual([
      ["Basic", 1500], ["Standard", 3500], ["Pro", 8900],
    ]);
    expect(clinicSubscription).toEqual({ setup: 20000, monthly: 3500 });
  });

  it("lists the five terms", () => {
    expect(pricingTerms).toHaveLength(5);
    expect(pricingTerms.join(" ")).toContain("มัดจำ 40%");
    expect(pricingTerms.join(" ")).toContain("ไม่เกิน 2 โปรเจกต์");
  });

  it("derives the home page starting prices from the Starter column (user decision 2026-09-25)", () => {
    for (const item of homeStartingPrices) expect(item.from).toBe(getPriceRow(item.serviceId).prices.starter);
    expect(homeStartingPrices.map((item) => item.from)).toEqual([30000, 60000, 120000, 250000]);
  });

  it("never quotes below the 30,000 floor (spec §13)", () => {
    for (const row of priceRows) expect(row.prices.starter).toBeGreaterThanOrEqual(30000);
  });

  it("formats baht the way Thai owners read it", () => {
    expect(formatBaht(150000)).toBe("150,000");
    expect(priceRangeLabel()).toBe("฿30,000-฿600,000");
  });
});
