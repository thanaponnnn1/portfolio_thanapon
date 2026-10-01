export type NotifyResult = "sent" | "not_configured" | "failed";
export type Env = Record<string, string | undefined>;

const PUSH_URL = "https://api.line.me/v2/bot/message/push";

/**
 * Push to the owner's own LINE via the OA's Messaging API. LINE Notify was
 * shut down in 2025, so this is the supported way. The 4s timeout keeps the
 * whole request inside spec §10's "notification within 5 seconds".
 */
export async function pushToOwner(text: string, env: Env = process.env, fetchImpl: typeof fetch = fetch): Promise<NotifyResult> {
  const token = env.LINE_CHANNEL_ACCESS_TOKEN;
  const to = env.LINE_OWNER_USER_ID;
  if (!token || !to) return "not_configured";

  try {
    const response = await fetchImpl(PUSH_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ to, messages: [{ type: "text", text: text.slice(0, 5000) }] }),
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) {
      console.error("LINE push rejected", response.status);
      return "failed";
    }
    return "sent";
  } catch (error) {
    console.error("LINE push failed", error);
    return "failed";
  }
}
