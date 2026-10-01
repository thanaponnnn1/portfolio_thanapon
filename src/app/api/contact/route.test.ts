import { afterEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

let ip = 0;
const post = (body: unknown) =>
  POST(new Request("http://x/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": `10.0.0.${++ip}` },
    body: JSON.stringify(body),
  }));

afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });

describe("POST /api/contact", () => {
  it("returns 503 not_configured when no channel is set up", async () => {
    vi.stubEnv("LINE_CHANNEL_ACCESS_TOKEN", "");
    vi.stubEnv("RESEND_API_KEY", "");
    const response = await post({ name: "หมอเอ", contact: "0812345678" });
    expect(response.status).toBe(503);
    expect((await response.json()).code).toBe("not_configured");
  });

  it("succeeds when LINE delivers even if email is not configured", async () => {
    vi.stubEnv("LINE_CHANNEL_ACCESS_TOKEN", "t");
    vi.stubEnv("LINE_OWNER_USER_ID", "U1");
    vi.stubEnv("RESEND_API_KEY", "");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("{}", { status: 200 })));
    expect((await post({ name: "หมอเอ", contact: "0812345678" })).status).toBe(200);
  });

  it("returns 502 when every configured channel fails", async () => {
    vi.stubEnv("LINE_CHANNEL_ACCESS_TOKEN", "t");
    vi.stubEnv("LINE_OWNER_USER_ID", "U1");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("", { status: 500 })));
    expect((await post({ name: "หมอเอ", contact: "0812345678" })).status).toBe(502);
  });

  it("silently accepts honeypot submissions", async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);
    expect((await post({ name: "bot", contact: "x", company: "spam" })).status).toBe(200);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("returns 502 when LINE is not configured and the email fails", async () => {
    vi.stubEnv("LINE_CHANNEL_ACCESS_TOKEN", "");
    vi.stubEnv("LINE_OWNER_USER_ID", "");
    vi.stubEnv("RESEND_API_KEY", "k");
    vi.stubEnv("CONTACT_FROM_EMAIL", "hello@example.com");
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("", { status: 500 })));
    expect((await post({ name: "หมอเอ", contact: "0812345678" })).status).toBe(502);
  });

  it("rate limits the fourth request from the same address in the window", async () => {
    vi.stubEnv("LINE_CHANNEL_ACCESS_TOKEN", "t");
    vi.stubEnv("LINE_OWNER_USER_ID", "U1");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("{}", { status: 200 })));
    const sameIp = () =>
      POST(new Request("http://x/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json", "x-forwarded-for": "203.0.113.9" },
        body: JSON.stringify({ name: "หมอเอ", contact: "0812345678" }),
      }));
    for (let i = 0; i < 3; i += 1) expect((await sameIp()).status).toBe(200);
    expect((await sameIp()).status).toBe(429);
  });
});
