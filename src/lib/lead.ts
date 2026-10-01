export type Lead = { name: string; contact: string; business: string; message: string };

const field = (body: Record<string, unknown>, key: string) => String(body[key] ?? "").trim();

export function parseLead(body: unknown): { ok: true; lead: Lead } | { ok: false; error: string } {
  const record = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
  const name = field(record, "name");
  // `email` is what the /cv form still sends; accept it as the contact channel.
  const contact = field(record, "contact") || field(record, "email");
  const business = field(record, "business");
  const message = field(record, "message");

  if (name.length < 1 || name.length > 100) return { ok: false, error: "กรุณากรอกชื่อ" };
  if (contact.length < 1 || contact.length > 200) return { ok: false, error: "กรุณากรอกเบอร์โทร LINE ID หรืออีเมล" };
  if (business.length > 200) return { ok: false, error: "ชื่อธุรกิจยาวเกินไป" };
  if (message.length > 5000) return { ok: false, error: "ข้อความยาวเกิน 5,000 ตัวอักษร" };
  return { ok: true, lead: { name, contact, business, message } };
}

export function formatLeadText(lead: Lead): string {
  return [
    "มีคนกรอกฟอร์มจากเว็บ",
    `ชื่อ: ${lead.name}`,
    `ติดต่อ: ${lead.contact}`,
    lead.business ? `ธุรกิจ/เว็บ: ${lead.business}` : "",
    lead.message ? `ข้อความ: ${lead.message}` : "",
  ].filter(Boolean).join("\n");
}
