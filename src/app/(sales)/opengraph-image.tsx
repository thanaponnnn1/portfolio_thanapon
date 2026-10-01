import { business } from "@/data/business";
import { ogSize, renderOgCard } from "@/lib/og";

export const alt = "ทำเว็บไซต์และระบบนัดหมายให้คลินิกและร้านค้า";
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOgCard({
    eyebrow: `รับทำเว็บและระบบ · ${business.city}`,
    title: "ทำเว็บไซต์และระบบนัดหมายให้คลินิกและร้านค้า",
    footer: `${business.lineId} · ${business.phoneDisplay}`,
  });
}
