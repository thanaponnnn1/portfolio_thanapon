export type ServiceId = "website" | "online-store" | "business-system" | "clinic-booking" | "line-bot" | "mobile-app";
export type Tier = "starter" | "standard" | "pro";
export type PriceRow = { id: ServiceId; label: string; prices: Record<Tier, number> };

export const tiers = ["starter", "standard", "pro"] as const satisfies readonly Tier[];
export const tierLabels: Record<Tier, string> = { starter: "Starter", standard: "Standard", pro: "Pro" };
/** The tier we want chosen; Pro exists to make it look reasonable (playbook §12, 48-laws rule 31). */
export const recommendedTier: Tier = "standard";

// Row order puts the website first: never open the sale with the clinic
// system, where a 9,900/yr off-the-shelf product wins on price (spec §6).
export const priceRows: PriceRow[] = [
  { id: "website", label: "เว็บไซต์", prices: { starter: 30000, standard: 70000, pro: 150000 } },
  { id: "online-store", label: "ร้านค้าออนไลน์", prices: { starter: 80000, standard: 150000, pro: 250000 } },
  { id: "business-system", label: "ระบบจัดการธุรกิจ", prices: { starter: 60000, standard: 150000, pro: 280000 } },
  { id: "clinic-booking", label: "ระบบนัดหมายคลินิก", prices: { starter: 120000, standard: 200000, pro: 400000 } },
  { id: "line-bot", label: "บอท LINE รับออเดอร์", prices: { starter: 35000, standard: 60000, pro: 80000 } },
  { id: "mobile-app", label: "แอปมือถือ", prices: { starter: 250000, standard: 400000, pro: 600000 } },
];

export function getPriceRow(id: ServiceId): PriceRow {
  const row = priceRows.find((candidate) => candidate.id === id);
  if (!row) throw new Error(`Unknown service ${id}`);
  return row;
}

/** Filled from input I-10. A service with no entry shows prices only, plus a LINE prompt for details. */
export const tierIncludes: Partial<Record<ServiceId, Record<Tier, string[]>>> = {};

export const maintenancePlans = [
  { name: "Basic", monthly: 1500, includes: [] as string[] },
  { name: "Standard", monthly: 3500, includes: [] as string[] },
  { name: "Pro", monthly: 8900, includes: [] as string[] },
];

export const clinicSubscription = { setup: 20000, monthly: 3500 };
/** Website + system + LINE automation + face-to-face in Korat: the offer nobody else can match (spec §6). */
export const clinicBundle = { from: 150000, to: 250000 };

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
).map((item) => ({ ...item, from: getPriceRow(item.serviceId).prices.starter }));

export function formatBaht(amount: number): string {
  return amount.toLocaleString("en-US");
}

export function priceRangeLabel(): string {
  const all = priceRows.flatMap((row) => Object.values(row.prices));
  return `฿${formatBaht(Math.min(...all))}-฿${formatBaht(Math.max(...all))}`;
}
