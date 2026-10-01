import { describe, expect, it, vi } from "vitest";
import { business } from "@/data/business";
import { sendLeadEmail } from "./email";

const lead = { name: "หมอเอ", contact: "0812345678", business: "", message: "" };
const env = { RESEND_API_KEY: "key", CONTACT_FROM_EMAIL: "hello@example.com" };
const ok = () => vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));
const sentBody = (fetchImpl: ReturnType<typeof vi.fn>) => JSON.parse(fetchImpl.mock.calls[0][1].body);

describe("sendLeadEmail", () => {
  it("is not_configured without the key or the sender, and does not call Resend", async () => {
    const fetchImpl = vi.fn();
    expect(await sendLeadEmail(lead, {}, fetchImpl)).toBe("not_configured");
    expect(await sendLeadEmail(lead, { RESEND_API_KEY: "key" }, fetchImpl)).toBe("not_configured");
    expect(await sendLeadEmail(lead, { CONTACT_FROM_EMAIL: "a@b.co" }, fetchImpl)).toBe("not_configured");
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("falls back to the business email when CONTACT_TO_EMAIL is empty or unset", async () => {
    // docker-compose passes "" for unset variables; Resend rejects an empty recipient.
    for (const to of [{ CONTACT_TO_EMAIL: "" }, {}]) {
      const fetchImpl = ok();
      expect(await sendLeadEmail(lead, { ...env, ...to }, fetchImpl)).toBe("sent");
      expect(sentBody(fetchImpl).to).toEqual([business.email]);
    }
  });

  it("uses CONTACT_TO_EMAIL when it is set", async () => {
    const fetchImpl = ok();
    await sendLeadEmail(lead, { ...env, CONTACT_TO_EMAIL: "owner@example.com" }, fetchImpl);
    expect(sentBody(fetchImpl).to).toEqual(["owner@example.com"]);
  });

  it("sets reply_to only when the contact looks like an email", async () => {
    const phone = ok();
    await sendLeadEmail(lead, env, phone);
    expect(sentBody(phone)).not.toHaveProperty("reply_to");

    const mail = ok();
    await sendLeadEmail({ ...lead, contact: "patient@example.com" }, env, mail);
    expect(sentBody(mail).reply_to).toBe("patient@example.com");
  });

  it("puts the name in the subject and authenticates with the key", async () => {
    const fetchImpl = ok();
    await sendLeadEmail(lead, env, fetchImpl);
    expect(sentBody(fetchImpl).subject).toContain("หมอเอ");
    expect(fetchImpl.mock.calls[0][0]).toBe("https://api.resend.com/emails");
    expect(fetchImpl.mock.calls[0][1].headers.Authorization).toBe("Bearer key");
  });

  it("reports failure instead of throwing", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(await sendLeadEmail(lead, env, vi.fn().mockResolvedValue(new Response("", { status: 422 })))).toBe("failed");
    expect(await sendLeadEmail(lead, env, vi.fn().mockRejectedValue(new Error("down")))).toBe("failed");
  });
});
