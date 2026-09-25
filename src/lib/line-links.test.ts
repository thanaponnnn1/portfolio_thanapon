import { describe, expect, it } from "vitest";
import { business } from "@/data/business";
import { lineMessageUrl } from "./line-links";

describe("lineMessageUrl", () => {
  it("pre-fills the text for an OA, and falls back to the add-friend link for a personal account", () => {
    const url = lineMessageUrl("ขอลองเดโม");
    const expected = business.lineIsOfficial
      ? `https://line.me/R/oaMessage/${encodeURIComponent(business.lineId)}/?${encodeURIComponent("ขอลองเดโม")}`
      : business.lineUrl;
    expect(url).toBe(expected);
  });
});
