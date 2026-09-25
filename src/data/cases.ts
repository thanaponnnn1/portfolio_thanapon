import { lineMessageUrl } from "@/lib/line-links";

export type CaseImage = { src: string; alt: string; caption: string; side: "front" | "back" };
export type CaseMetric = { label: string; value: string; source: string };

export type CaseStudy = {
  slug: string;
  published: boolean;
  /** 1-4 = home page order; 0 = not featured. */
  featured: number;
  kind: "client" | "demo";
  hasBackOffice: boolean;
  title: string;
  cardTitle: string;
  cardResult: string;
  /** Internal-link anchor text: service + place, never "อ่านต่อ" (spec §14). */
  linkText: string;
  business: { type: string; province?: string; clientName?: string };
  problem: string;
  work: string[];
  /** A number when one exists; otherwise what changed (spec §5.4). */
  result: string;
  metrics: CaseMetric[];
  images: CaseImage[];
  demo?: { href: string; label: string };
  video?: string;
  seo: { title: string; description: string };
};

const img = (slug: string, file: string) => `/images/work/${slug}/${file}`;

export const caseStudies: CaseStudy[] = [
  {
    slug: "dental-clinic-website",
    published: false,
    featured: 1,
    kind: "client",
    hasBackOffice: false, // content lives in data files; Colon_b has no admin UI
    title: "เว็บไซต์คลินิกทันตกรรมในโคราช ที่ Google ให้คะแนน SEO เต็ม 100",
    cardTitle: "เว็บคลินิกทันตกรรม",
    cardResult: "คะแนน SEO และการเข้าถึง 100 เต็มทุกหน้าที่วัด",
    linkText: "ดูเคสเว็บคลินิกทันตกรรม โคราช",
    business: { type: "คลินิกทันตกรรม", province: "นครราชสีมา", clientName: "Beyond B" },
    // CONFIRM: inferred from Colon_b site.ts (Facebook page + 4.9 from 64 Google reviews) and spec §16 ("เว็บเปิดไม่กี่วัน")
    problem:
      "คลินิกมีเพจ Facebook และรีวิวจากคนไข้อยู่แล้ว แต่ยังไม่มีเว็บของตัวเอง คนที่ค้น Google หาจัดฟันหรือรากฟันเทียมในโคราชจึงไปเจอคลินิกอื่นก่อน",
    work: [
      "เว็บ 9 หน้า มีหน้าแยกให้บริการ 11 รายการ ให้ Google จับคู่กับคำที่คนค้นได้ตรง", // Colon_b docs/deploy.md:87 + route count
      "แกลเลอรีเคสก่อนและหลังพร้อมตัวกรองตามบริการ คนไข้เลือกดูเฉพาะเรื่องที่สนใจ",
      "บทความ 5 เรื่อง ตอบคำถามที่คนไข้ถามก่อนตัดสินใจ", // frontend/content/articles
      "ปุ่ม LINE และปุ่มโทรลอยอยู่ทุกหน้า กดแล้วคุยกับคลินิกได้ทันที", // docs/00-design-spec.md:122
      "ลดขนาดหน้าแรกจาก 1,061 KB เหลือ 597 KB ให้เปิดบนมือถือได้ไวขึ้น", // docs/lighthouse.md:35
    ],
    result:
      'เว็บเปิดได้ไม่กี่วัน ขึ้นหน้า 3 ของ Google แล้วสำหรับคำว่า "จัดฟันใสโคราช ราคา" (ประมาณอันดับ 22-23 วัดแบบไม่ระบุตัวตน 24 ก.ย. 2569)', // spec §16
    metrics: [
      { label: "SEO (Lighthouse)", value: "100", source: "Colon_b docs/lighthouse.md, 16 ก.ย. 2569" },
      { label: "การเข้าถึง (Lighthouse)", value: "100", source: "Colon_b docs/lighthouse.md, 16 ก.ย. 2569" },
      { label: "ความเร็วบนคอมพิวเตอร์", value: "95-99", source: "Colon_b docs/lighthouse.md:9-13" },
    ],
    images: [
      { src: img("dental-clinic-website", "home-desktop.webp"), side: "front", alt: "หน้าแรกเว็บคลินิกทันตกรรมบนคอมพิวเตอร์", caption: "หน้าแรกบอกบริการ ราคา และปุ่มจองในจอแรก คนไข้ไม่ต้องเลื่อนหา" },
      { src: img("dental-clinic-website", "home-mobile.webp"), side: "front", alt: "หน้าแรกเว็บคลินิกบนมือถือ", caption: "คนไข้ส่วนใหญ่เปิดจากมือถือ ปุ่ม LINE และโทรจึงอยู่ใต้นิ้วโป้งเสมอ" },
      { src: img("dental-clinic-website", "service-invisalign.webp"), side: "front", alt: "หน้าบริการจัดฟันใส", caption: "หน้าบริการแยกรายการ Google จึงส่งคนที่ค้นเรื่องนั้นมาที่หน้านี้ตรงๆ" },
      { src: img("dental-clinic-website", "reviews-gallery.webp"), side: "front", alt: "แกลเลอรีเคสก่อนและหลังพร้อมตัวกรอง", caption: "ตัวกรองตามบริการ คนไข้เห็นเคสที่ใกล้กับตัวเองก่อนตัดสินใจ" },
      { src: img("dental-clinic-website", "lighthouse.webp"), side: "front", alt: "รายงาน Lighthouse คะแนน SEO 100", caption: "คะแนนจากเครื่องมือของ Google เอง ไม่ใช่คำโฆษณา" },
    ],
    seo: {
      title: "ผลงานรับทำเว็บคลินิกทันตกรรม โคราช",
      description: "เคสเว็บไซต์คลินิกทันตกรรมในโคราช คะแนน SEO 100 จาก Lighthouse ขึ้นหน้า 3 ของ Google ภายในไม่กี่วันหลังเปิดเว็บ",
    },
  },
  {
    slug: "clinic-booking-system",
    published: false,
    featured: 2,
    kind: "demo", // cinic_system: demo brand "THNP Clinic", no real client, not deployed
    hasBackOffice: true,
    title: "ระบบนัดหมายคลินิกที่เตือนนัดและหาคนมาเสียบคิวว่างผ่าน LINE ให้เอง",
    cardTitle: "ระบบนัดหมายและดูแลลูกค้าคลินิก",
    cardResult: "เตือนนัดก่อน 1 วันและ 2 ชั่วโมง คิวที่ยกเลิกส่งให้คนที่รอคิวทันที",
    linkText: "ดูระบบนัดหมายคลินิกผ่าน LINE",
    business: { type: "คลินิกความงามและสปา" },
    problem:
      "คนไข้ลืมนัด คิวที่ยกเลิกกลางวันไม่มีใครรู้จนเลยเวลา และลูกค้าที่หายไปหลายเดือนก็ไม่มีใครตามกลับมา เงินที่หายไปตรงนี้ไม่มีตัวเลขให้เจ้าของเห็น",
    work: [
      "ส่ง LINE เตือนนัดก่อน 1 วันและก่อน 2 ชั่วโมง พร้อมปุ่มยืนยันและปุ่มขอเลื่อน", // README.md:11
      "คิวที่ถูกยกเลิก ระบบส่งให้คนที่รอคิวอยู่ ใครกดก่อนได้คิวนั้น", // README.md:12
      "ลูกค้าที่ไม่กลับมา 3 เดือนขึ้นไป ระบบส่งข้อความตามให้เอง และมีหน้าดูว่ากลับมากี่คน ได้เงินเท่าไร", // README.md:13, plan:592
      "เตือนคอร์สใกล้หมดอายุ และส่งสรุปยอดประจำวันเข้า LINE เจ้าของตอน 3 ทุ่ม", // README.md:14, plan:541
      "แบ่งสิทธิ์ 3 ระดับ พนักงานบางตำแหน่งมองไม่เห็นเบอร์โทรลูกค้า", // README.md:63-67
    ],
    result:
      "นี่คือระบบตัวอย่างที่พร้อมติดตั้ง ยังไม่ได้ใช้งานกับคลินิกจริง จึงยังไม่มีตัวเลขผลลัพธ์มาอวด ทัก LINE มาขอลองเดโมแล้วกดดูเองได้เลย",
    metrics: [],
    images: [
      { src: img("clinic-booking-system", "queue-board.webp"), side: "back", alt: "กระดานคิววันนี้แยกตามพนักงาน", caption: "เปิดมาเห็นทันทีว่าใครว่าง ใครติดลูกค้า สีบอกสถานะแต่ละคิว" },
      { src: img("clinic-booking-system", "calendar.webp"), side: "back", alt: "ปฏิทินนัดหมายของคลินิก", caption: "นัดทั้งสัปดาห์ในหน้าเดียว ไม่ต้องเปิดสมุดทีละหน้า" },
      { src: img("clinic-booking-system", "winback.webp"), side: "back", alt: "หน้าแคมเปญตามลูกค้าเก่า", caption: "ส่งไปกี่คน กลับมากี่คน ได้เงินเท่าไร เห็นเป็นตัวเลข" },
      { src: img("clinic-booking-system", "daily-summary.webp"), side: "back", alt: "สรุปยอดประจำวันพร้อมกราฟ 7 วัน", caption: "สรุปยอดวันนี้ เทียบ 7 วันย้อนหลัง แยกตามพนักงาน" },
      { src: img("clinic-booking-system", "line-reminder.webp"), side: "front", alt: "ข้อความเตือนนัดใน LINE พร้อมปุ่มยืนยัน", caption: "คนไข้กดยืนยันหรือขอเลื่อนได้ในแชต ไม่ต้องโทรกลับ" },
    ],
    demo: { href: lineMessageUrl("ขอลองเดโมระบบนัดหมายคลินิก"), label: "ขอลองเดโม ทาง LINE" },
    // video: "<I-14 unlisted YouTube URL>" — add when provided
    seo: {
      title: "ระบบนัดหมายคลินิก เตือนนัดผ่าน LINE อัตโนมัติ",
      description: "ระบบจองคิวและเตือนนัดผ่าน LINE สำหรับคลินิก คิวที่ยกเลิกส่งให้คนรอคิวเอง ตามลูกค้าเก่าให้อัตโนมัติ ขอลองเดโมได้",
    },
  },
  {
    slug: "used-car-dealer",
    published: false,
    featured: 3,
    kind: "client", // CONFIRM via I-9
    hasBackOffice: true,
    title: "เว็บเต็นท์รถมือสองพร้อมหลังบ้าน ร้านลงรถ แก้ราคา และดูรายชื่อคนสนใจได้เอง",
    cardTitle: "เว็บเต็นท์รถมือสอง",
    cardResult: 'ค้นรถด้วยคำที่คนพิมพ์จริง พิมพ์ "ดีแมค" ก็เจอ D-Max',
    linkText: "ดูเคสเว็บเต็นท์รถมือสองพร้อมหลังบ้าน",
    business: { type: "เต็นท์รถมือสอง", province: "นครราชสีมา", clientName: "วี ออโต้คาร์ส" }, // V-autocar constants.ts:14
    // CONFIRM
    problem:
      "รถในเต็นท์เปลี่ยนทุกสัปดาห์ แต่ข้อมูลรถกระจายอยู่ในโพสต์เพจกับคลิป คนที่อยากรู้ราคาหรือค่างวดต้องทักมาถามทีละคัน",
    work: [
      'หน้ารวมรถพร้อมค้นหาภาษาไทยและตัวกรอง พิมพ์ "ดีแมค" ก็เจอ D-Max',
      "หน้ารถแต่ละคันมีแกลเลอรีและเครื่องคำนวณค่างวด ลูกค้าเห็นตัวเลขก่อนทักมา",
      "ฟอร์มขายรถ บันทึกข้อมูลเข้าหลังบ้าน แล้วเปิดแชต LINE ของร้านพร้อมข้อความให้ทันที", // lead-service.ts:42-48
      "หลังบ้าน 11 หน้า ร้านเพิ่มรถ อัปรูป แก้โปรโมชัน และดูรายชื่อคนสนใจได้เอง",
    ],
    result:
      "สิ่งที่เปลี่ยน: ร้านอัปเดตรถและราคาได้เองจากหลังบ้าน และข้อมูลคนที่อยากขายรถเข้ามาอยู่ที่เดียว ไม่จมหายในแชต",
    metrics: [],
    // NEVER capture the reviews page: its names are invented and sit next to real customer photos (reviews.ts:8-11).
    images: [
      { src: img("used-car-dealer", "car-list.webp"), side: "front", alt: "หน้ารวมรถพร้อมช่องค้นหาและตัวกรอง", caption: "ค้นด้วยคำที่ลูกค้าพิมพ์จริง ไม่ต้องสะกดชื่อรุ่นให้ถูก" },
      { src: img("used-car-dealer", "car-detail-loan.webp"), side: "front", alt: "หน้ารายละเอียดรถพร้อมเครื่องคำนวณค่างวด", caption: "ลูกค้าเห็นค่างวดเองก่อนทัก คำถามที่มาถึงร้านจึงเป็นคนที่พร้อมซื้อ" },
      { src: img("used-car-dealer", "admin-dashboard.webp"), side: "back", alt: "หน้าแดชบอร์ดหลังบ้านเต็นท์รถ", caption: "หลังบ้านสรุปรถในเต็นท์และคนที่ติดต่อเข้ามา" },
      { src: img("used-car-dealer", "admin-car-edit.webp"), side: "back", alt: "หน้าแก้ไขข้อมูลรถและอัปโหลดรูป", caption: "ลงรถคันใหม่และอัปรูปได้เอง ไม่ต้องรอโปรแกรมเมอร์" },
      { src: img("used-car-dealer", "admin-leads.webp"), side: "back", alt: "กล่องรายชื่อคนที่ส่งฟอร์มขายรถ", caption: "คนที่อยากขายรถอยู่ในรายการเดียว ตามต่อได้ทุกราย" },
    ],
    seo: {
      title: "ผลงานรับทำเว็บเต็นท์รถมือสอง พร้อมระบบหลังบ้าน",
      description: "เว็บเต็นท์รถมือสอง ค้นหารถภาษาไทย คำนวณค่างวด ฟอร์มขายรถเข้า LINE และหลังบ้านที่ร้านลงรถเองได้",
    },
  },
  {
    slug: "online-store",
    published: false,
    featured: 4,
    kind: "client", // CONFIRM via I-9
    hasBackOffice: true,
    title: "ร้านค้าออนไลน์พร้อมหลังบ้าน ลูกค้าจ่ายด้วย QR พร้อมเพย์ เจ้าของดูยอดขายได้ในหน้าเดียว",
    cardTitle: "ร้านค้าออนไลน์พร้อมหลังบ้าน",
    cardResult: "ออเดอร์ที่ไม่จ่ายภายในเวลา ระบบคืนของเข้าสต็อกเอง",
    linkText: "ดูเคสร้านค้าออนไลน์พร้อมระบบหลังบ้าน",
    business: { type: "แบรนด์อาหารพร้อมทาน ขายปลีกและขายส่ง", clientName: "ลิ้นเทพ" },
    // CONFIRM
    problem:
      "ขายทั้งออนไลน์ ออกบูธ และรับออเดอร์ขายส่ง ออเดอร์กับการจ่ายเงินแยกกันอยู่หลายที่ ต้องมานั่งไล่เช็กยอดเองทีละรายการ",
    work: [
      "หน้าร้านออนไลน์ ตะกร้า คูปอง และค่าส่งตามพื้นที่",
      "จ่ายด้วย QR พร้อมเพย์ผ่าน Omise พร้อมนับถอยหลัง 15 นาที", // docs/frontend-plan.md:52
      "ฟอร์มขอใบเสนอราคาขายส่ง และตารางออกบูธ",
      "หลังบ้านเห็นยอดขายวันนี้ เดือนนี้ ออเดอร์รอจ่าย และรีวิวรออนุมัติในหน้าเดียว", // DashboardPage.tsx:57-68
      "ออเดอร์ที่ไม่จ่ายภายในเวลา ระบบปล่อยของคืนเอง และส่งออกออเดอร์เป็นไฟล์ CSV ได้", // releaseExpiredOrders.job.ts
    ],
    result:
      "สิ่งที่เปลี่ยน: ออเดอร์จากทุกช่องทางอยู่ในหลังบ้านเดียว เจ้าของเปิดดูยอดได้ทันทีโดยไม่ต้องรวมไฟล์เอง",
    metrics: [],
    // Do not use tv-show-*.jpg or booth-celeb.jpg (a celebrity), and never capture with the shared Supabase keys.
    images: [
      { src: img("online-store", "home.webp"), side: "front", alt: "หน้าแรกร้านค้าออนไลน์", caption: "สินค้าขายดีและโปรโมชันอยู่จอแรก" },
      { src: img("online-store", "checkout-promptpay.webp"), side: "front", alt: "หน้าชำระเงินด้วย QR พร้อมเพย์พร้อมตัวนับเวลา", caption: "สแกนจ่ายได้ทันที นับถอยหลังให้ลูกค้ารู้ว่าต้องจ่ายภายในเมื่อไร" },
      { src: img("online-store", "admin-dashboard.webp"), side: "back", alt: "แดชบอร์ดหลังบ้านยอดขายวันนี้และเดือนนี้", caption: "ยอดวันนี้ เดือนนี้ และสิ่งที่ต้องทำต่อ อยู่ในหน้าเดียว" },
      { src: img("online-store", "admin-orders.webp"), side: "back", alt: "รายการออเดอร์พร้อมสถานะ", caption: "ทุกออเดอร์มีประวัติสถานะ ตอบลูกค้าได้ว่าของอยู่ขั้นไหน" },
    ],
    seo: {
      title: "ผลงานรับทำร้านค้าออนไลน์พร้อมระบบหลังบ้าน",
      description: "ร้านค้าออนไลน์รับจ่าย QR พร้อมเพย์ คูปอง ค่าส่งตามพื้นที่ และหลังบ้านดูยอดขาย ออเดอร์ และสต็อกได้ในหน้าเดียว",
    },
  },
];

export const publishedCases = caseStudies.filter((study) => study.published);
export const featuredCases = caseStudies
  .filter((study) => study.featured > 0)
  .sort((a, b) => a.featured - b.featured);

export function getCase(slug: string): CaseStudy | undefined {
  return publishedCases.find((study) => study.slug === slug);
}
