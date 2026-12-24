import { describe, expect, it } from "vitest";
import { business } from "./business";
import { caseStudies } from "./cases";
import { faqs } from "./faq";
import { clipPackages, priceRows, pricingTerms } from "./pricing";
import { services } from "./services";

// Spec §10: none of these may reach a sales page. Playbook §6.1: words every
// competitor also says are noise. Checked at the data layer so a regression
// fails in milliseconds, not in a browser.
const BANNED = ["Backend Developer", "GPA", "kkumail", "ครบวงจร", "ดีที่สุด", "มาตรฐานสากล", "ใส่ใจทุกรายละเอียด"];

describe("sales copy", () => {
  it("contains no banned words", () => {
    const text = JSON.stringify({ business, caseStudies, clipPackages, faqs, priceRows, pricingTerms, services });
    for (const word of BANNED) expect(text, word).not.toContain(word);
  });

  it("quotes the real clip prices in the FAQ", () => {
    const answer = faqs.find((item) => item.q.includes("คลิป AI"))?.a ?? "";
    for (const item of clipPackages) expect(answer).toContain(`${item.unit}ละ ${item.price} บาท`);
  });
});
