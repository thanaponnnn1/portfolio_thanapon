import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="bg-mesh relative overflow-hidden">
      <div aria-hidden className="bg-dots pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-xl px-4 py-32 text-center">
        <p aria-hidden className="text-brand-gradient text-7xl font-extrabold tracking-tight">404</p>
        <h1 className="mt-4 text-3xl font-extrabold">ไม่พบหน้านี้</h1>
        <p className="mt-4 text-ink-dim">ลิงก์อาจเปลี่ยนไปแล้ว</p>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full border border-line bg-surface px-6 font-semibold text-accent shadow-soft transition hover:shadow-lift"
        >
          <ArrowLeft className="size-4" aria-hidden />
          กลับหน้าแรก
        </Link>
      </div>
    </main>
  );
}
