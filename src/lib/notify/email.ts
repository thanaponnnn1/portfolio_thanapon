import { business } from "@/data/business";
import type { Lead } from "@/lib/lead";
import { formatLeadText } from "@/lib/lead";
import type { Env, NotifyResult } from "./line";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendLeadEmail(lead: Lead, env: Env = process.env, fetchImpl: typeof fetch = fetch): Promise<NotifyResult> {
  const apiKey = env.RESEND_API_KEY;
  const from = env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) return "not_configured";

  try {
    const response = await fetchImpl("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [env.CONTACT_TO_EMAIL || business.email],
        ...(EMAIL_PATTERN.test(lead.contact) ? { reply_to: lead.contact } : {}),
        subject: `ฟอร์มจากเว็บ: ${lead.name}`,
        text: formatLeadText(lead),
      }),
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) {
      // Never surface the provider's body: it can contain the key id.
      console.error("Resend rejected the message", response.status);
      return "failed";
    }
    return "sent";
  } catch (error) {
    console.error("Resend failed", error);
    return "failed";
  }
}
