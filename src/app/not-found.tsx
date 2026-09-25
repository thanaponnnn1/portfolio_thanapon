import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-4 py-32 text-center">
      <h1 className="text-3xl font-bold">ไม่พบหน้านี้</h1>
      <p className="mt-4 text-ink-dim">ลิงก์อาจเปลี่ยนไปแล้ว</p>
      <Link href="/" className="mt-8 inline-block text-accent underline">กลับหน้าแรก</Link>
    </main>
  );
}
