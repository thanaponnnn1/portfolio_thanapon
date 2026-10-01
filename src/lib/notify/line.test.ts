import { describe, expect, it, vi } from "vitest";
import { pushToOwner } from "./line";

const env = { LINE_CHANNEL_ACCESS_TOKEN: "token", LINE_OWNER_USER_ID: "U123" };

describe("pushToOwner", () => {
  it("is not_configured without both env vars, and does not call LINE", async () => {
    const fetchImpl = vi.fn();
    expect(await pushToOwner("hi", {}, fetchImpl)).toBe("not_configured");
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("pushes a text message to the owner", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));
    expect(await pushToOwner("hi", env, fetchImpl)).toBe("sent");
    const [url, init] = fetchImpl.mock.calls[0];
    expect(url).toBe("https://api.line.me/v2/bot/message/push");
    expect(init.headers.Authorization).toBe("Bearer token");
    expect(JSON.parse(init.body)).toEqual({ to: "U123", messages: [{ type: "text", text: "hi" }] });
  });

  it("reports failure instead of throwing", async () => {
    expect(await pushToOwner("hi", env, vi.fn().mockResolvedValue(new Response("", { status: 400 })))).toBe("failed");
    expect(await pushToOwner("hi", env, vi.fn().mockRejectedValue(new Error("down")))).toBe("failed");
  });
});
