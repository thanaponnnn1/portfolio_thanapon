import { NextResponse } from "next/server";
import { formatLeadText, parseLead } from "@/lib/lead";
import { sendLeadEmail } from "@/lib/notify/email";
import { pushToOwner } from "@/lib/notify/line";

const MAX_PER_WINDOW = 3;
const WINDOW_MS = 10 * 60 * 1000;

/**
 * In-memory rate limit. Resets on redeploy and is per-instance, so it is a
 * speed bump against casual spam rather than a real defence — good enough for
 * a portfolio contact form, and it needs no external store.
 */
const hits = new Map<string, number[]>();

function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);

  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return true;
  }

  recent.push(now);
  hits.set(key, recent);
  return false;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "ข้อมูลไม่ถูกต้อง" }, { status: 400 });
  }

  // Bots fill every field they find; humans never see this one.
  if (String((body as Record<string, unknown>)?.company ?? "").trim()) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const parsed = parseLead(body);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "ส่งถี่เกินไป ลองใหม่ภายหลัง หรือทัก LINE แทน" }, { status: 429 });
  }

  // LINE is the channel the owner actually watches (spec §7); email is the
  // backup. The lead counts as delivered if either one lands.
  const results = await Promise.all([pushToOwner(formatLeadText(parsed.lead)), sendLeadEmail(parsed.lead)]);

  if (results.includes("sent")) return NextResponse.json({ ok: true }, { status: 200 });
  if (results.every((result) => result === "not_configured")) {
    return NextResponse.json({ code: "not_configured", error: "ยังไม่ได้ตั้งค่าการส่งข้อความ" }, { status: 503 });
  }
  return NextResponse.json({ error: "ส่งไม่สำเร็จ ลองทัก LINE แทน" }, { status: 502 });
}
