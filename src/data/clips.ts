export type ClipSample = { slug: string; title: string; style: string; length: string };

// The page's own clips, not client work. Files: public/videos/clips/<slug>.mp4 and .webp.
export const clipSamples: ClipSample[] = [
  { slug: "level-00", title: "เลเวล 00", style: "การ์ตูน 3D", length: "ตัดมา 60 วินาทีแรก จากตอนยาว 2:15 นาที" },
  { slug: "yom-ploi-mue", title: "ยอมปล่อยมือ", style: "การ์ตูนเล่าเรื่อง", length: "คลิปเดี่ยว 58 วินาที" },
  { slug: "korat-shop", title: "แก้ร้านให้คนหาเจอ ตอน 1", style: "ซีรีส์ความรู้", length: "ซีรีส์ 6 ตอน ตอนนี้ยาว 30 วินาที" },
];
