export type ServiceId = "website" | "online-store" | "business-system" | "clinic-booking" | "line-bot" | "mobile-app";
export type PriceRow = { id: ServiceId; label: string; price: number };

// One price per service, set by the owner on 2026-10-01 (replaces the 3-tier table in spec §6).
// Row order puts the website first: never open the sale with the clinic
// system, where a 9,900/yr off-the-shelf product wins on price (spec §6).
export const priceRows: PriceRow[] = [
  { id: "website", label: "เว็บไซต์", price: 10000 },
  { id: "online-store", label: "ร้านค้าออนไลน์", price: 20000 },
  { id: "business-system", label: "ระบบจัดการธุรกิจ", price: 30000 },
  { id: "clinic-booking", label: "ระบบนัดหมายคลินิก", price: 30000 },
  { id: "line-bot", label: "บอท LINE รับออเดอร์", price: 15000 },
  { id: "mobile-app", label: "แอปมือถือ", price: 20000 },
];

export function getPriceRow(id: ServiceId): PriceRow {
  const row = priceRows.find((candidate) => candidate.id === id);
  if (!row) throw new Error(`Unknown service ${id}`);
  return row;
}

export type ClipPackage = { label: string; price: number; unit: string; detail: string };

// AI clip prices, set by the owner on 2026-12-24. Kept out of priceRows because
// lowestPrice() feeds the "ราคารับทำเว็บไซต์ เริ่มต้น" title.
export const clipPackages: ClipPackage[] = [
  { label: "คลิปเดี่ยว", price: 200, unit: "คลิป", detail: "ยาว 60-75 วินาที" },
  { label: "ซีรีส์ 6 ตอน", price: 500, unit: "ชุด", detail: "ตอนละประมาณ 25-30 วินาที" },
];

export const maintenancePlans = [
  { name: "Basic", monthly: 1500, includes: [] as string[] },
  { name: "Standard", monthly: 3500, includes: [] as string[] },
  { name: "Pro", monthly: 8900, includes: [] as string[] },
];

export const clinicSubscription = { setup: 20000, monthly: 3500 };

export const pricingTerms = [
  "ราคาไม่รวม VAT โดเมน โฮสต์ และค่าบริการภายนอก",
  "มัดจำ 40% เริ่มงาน",
  "แก้ไขฟรี 2 รอบต่อขั้นตอน",
  "รับประกัน 90 วัน",
  "รับงานพร้อมกันไม่เกิน 2 โปรเจกต์",
];

export const homeStartingPrices = (
  [
    { serviceId: "website", label: "เว็บไซต์คลินิกและธุรกิจ" },
    { serviceId: "business-system", label: "ระบบจัดการธุรกิจ + Dashboard" },
    { serviceId: "clinic-booking", label: "ระบบนัดหมาย + LINE อัตโนมัติ" },
    { serviceId: "mobile-app", label: "แอปมือถือ iOS และ Android" },
  ] as const
).map((item) => ({ ...item, from: getPriceRow(item.serviceId).price }));

export function formatBaht(amount: number): string {
  return amount.toLocaleString("en-US");
}

/** The cheapest service price: what "เริ่มต้น" means site-wide. */
export function lowestPrice(): number {
  return Math.min(...priceRows.map((row) => row.price));
}

export function priceRangeLabel(): string {
  const all = priceRows.map((row) => row.price);
  return `฿${formatBaht(lowestPrice())}-฿${formatBaht(Math.max(...all))}`;
}
