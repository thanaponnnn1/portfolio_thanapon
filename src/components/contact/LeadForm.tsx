"use client";

import { useState } from "react";
import { LineButton } from "@/components/site/LineButton";
import { business } from "@/data/business";

type Status = "idle" | "sending" | "sent" | "error" | "unconfigured";

export function LeadForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    const data = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await response.json().catch(() => ({}));
      if (response.ok) {
        window.umami?.track("contact-submit");
        setStatus("sent");
      } else if (json.code === "not_configured") {
        setStatus("unconfigured");
      } else {
        setError(json.error ?? "ส่งไม่สำเร็จ");
        setStatus("error");
      }
    } catch {
      setError("เชื่อมต่อไม่ได้");
      setStatus("error");
    }
  }

  if (status === "sent") return <p role="status" className="rounded-lg bg-panel p-5 font-semibold">ได้รับข้อความแล้ว ผมจะติดต่อกลับภายใน {business.replyWithin} ในเวลา {business.hours}</p>;
  if (status === "unconfigured") return <div role="status" className="space-y-3"><p>ฟอร์มยังใช้ไม่ได้ชั่วคราว ทัก LINE แทนได้เลย</p><LineButton location="form-fallback" /></div>;

  const input = "mt-1 block w-full rounded-lg border border-line bg-surface px-4 py-3 text-base";
  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <label className="block">ชื่อ<input name="name" required autoComplete="name" className={input} /></label>
      <label className="block">เบอร์โทร LINE ID หรืออีเมล<input name="contact" required className={input} /></label>
      <label className="block">ชื่อคลินิก ร้าน หรือเว็บไซต์ (ถ้ามี)<input name="business" className={input} /></label>
      <label className="block">อยากให้ช่วยเรื่องอะไร (ถ้ามี)<textarea name="message" rows={4} className={input} /></label>
      {/* Honeypot: visually hidden, skipped by keyboard and screen readers. */}
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      {status === "error" ? <p role="alert" className="text-red-700">{error}</p> : null}
      <button type="submit" disabled={status === "sending"} className="min-h-12 rounded-full bg-ink px-6 font-bold text-background disabled:opacity-60">
        {status === "sending" ? "กำลังส่ง…" : "ส่งข้อความ"}
      </button>
    </form>
  );
}
