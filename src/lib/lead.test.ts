import { describe, expect, it } from "vitest";
import { formatLeadText, parseLead } from "./lead";

describe("parseLead", () => {
  it("accepts the minimum: a name and one way to reach them (playbook §9)", () => {
    expect(parseLead({ name: "หมอเอ", contact: "0812345678" })).toEqual({
      ok: true,
      lead: { name: "หมอเอ", contact: "0812345678", business: "", message: "" },
    });
  });

  it("keeps the legacy /cv form working, which sends `email`", () => {
    const result = parseLead({ name: "HR", email: "hr@example.com", message: "Hello there, a role for you" });
    expect(result.ok && result.lead.contact).toBe("hr@example.com");
  });

  it("rejects a missing name or contact in Thai", () => {
    expect(parseLead({ name: "", contact: "0812345678" })).toEqual({ ok: false, error: "กรุณากรอกชื่อ" });
    expect(parseLead({ name: "หมอเอ", contact: "" })).toEqual({ ok: false, error: "กรุณากรอกเบอร์โทร LINE ID หรืออีเมล" });
  });

  it("caps field lengths", () => {
    expect(parseLead({ name: "ก".repeat(101), contact: "x" }).ok).toBe(false);
    // The /cv textarea allows 5,000 characters, so the server must accept that many.
    expect(parseLead({ name: "หมอเอ", contact: "081", message: "ก".repeat(5000) }).ok).toBe(true);
    expect(parseLead({ name: "หมอเอ", contact: "081", message: "ก".repeat(5001) }).ok).toBe(false);
  });
});

describe("formatLeadText", () => {
  it("fits in one LINE notification with the essentials first", () => {
    const text = formatLeadText({ name: "หมอเอ", contact: "0812345678", business: "คลินิก A", message: "" });
    expect(text.split("\n")[0]).toBe("มีคนกรอกฟอร์มจากเว็บ");
    expect(text).toContain("ชื่อ: หมอเอ");
    expect(text).toContain("ติดต่อ: 0812345678");
    expect(text).toContain("ธุรกิจ/เว็บ: คลินิก A");
    expect(text).not.toContain("ข้อความ:");
  });
});
