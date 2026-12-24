import { clipPackages, type ClipPackage, type ServiceId } from "./pricing";

export type Service = {
  /** Also the #anchor the footer links to. */
  id: "clinic-website" | "booking-system" | "back-office" | "line-bot" | "mobile-app" | "ai-clips";
  /** H2 carries the target keyword (spec §7 SEO list). */
  heading: string;
  lead: string;
  bullets: string[];
  proofSlugs: string[];
  note?: string;
} & ({ priceFrom: ServiceId } | { packages: ClipPackage[] });

export const services: Service[] = [
  {
    id: "clinic-website",
    heading: "รับทำเว็บคลินิกและเว็บไซต์ธุรกิจ ในโคราช",
    lead: "เว็บที่ Google อ่านง่าย เปิดบนมือถือไว และขึ้นตามคำที่คนในจังหวัดพิมพ์หาจริง ไม่ใช่แค่หน้าสวยที่ไม่มีใครเจอ",
    bullets: [
      "หน้าแยกสำหรับทุกบริการ ให้ Google จับคู่กับคำที่คนค้นได้ตรง",
      "ปุ่ม LINE และปุ่มโทรอยู่ทุกหน้า",
      "ข้อมูลที่ Google ใช้แสดงดาวรีวิวและเวลาเปิดในผลค้นหา",
      "วัดคะแนนด้วยเครื่องมือของ Google ก่อนส่งมอบ พร้อมรายงาน",
    ],
    priceFrom: "website",
    proofSlugs: ["dental-clinic-website"],
  },
  {
    id: "booking-system",
    heading: "ระบบนัดหมายคลินิกและระบบจองคิวผ่าน LINE",
    lead: "เตือนนัดให้เอง หาคนมาเสียบคิวที่ว่างให้เอง และตามลูกค้าเก่าให้เอง เจ้าของดูตัวเลขทั้งหมดได้ในหน้าเดียว",
    bullets: [
      "เตือนนัดผ่าน LINE ก่อน 1 วันและก่อน 2 ชั่วโมง คนไข้กดยืนยันหรือขอเลื่อนได้ในแชต",
      "คิวที่ยกเลิก ระบบส่งให้คนที่รอคิว ใครกดก่อนได้คิว",
      "ตามลูกค้าที่หายไป 3 เดือนขึ้นไปอัตโนมัติ",
      "สรุปยอดประจำวันส่งเข้า LINE เจ้าของทุกคืน",
    ],
    priceFrom: "clinic-booking",
    proofSlugs: ["clinic-booking-system"],
    // Honest positioning against off-the-shelf clinic software (spec §6, 48-laws rule 12).
    note: "ถ้าคลินิกใช้โปรแกรมสำเร็จรูปอยู่แล้วและพอใจ ใช้ต่อได้เลย ระบบนี้เหมาะกับคลินิกที่มีขั้นตอนเฉพาะ มีหลายสาขา หรืออยากเป็นเจ้าของข้อมูลคนไข้เอง",
  },
  {
    id: "back-office",
    heading: "รับทำระบบหลังบ้านและ Dashboard สำหรับร้านค้า",
    lead: "เลิกจดออเดอร์ในสมุดหรือ Excel หลายไฟล์ ทุกคนในร้านเห็นข้อมูลชุดเดียวกัน และเจ้าของดูยอดได้ทันที",
    bullets: [
      "ออเดอร์ สต็อก และสถานะจัดส่งในที่เดียว",
      "ยอดขายวันนี้และเดือนนี้บนหน้าแรกของหลังบ้าน",
      "แบ่งสิทธิ์พนักงาน ใครเห็นอะไรได้บ้าง",
      "ส่งออกข้อมูลเป็นไฟล์ Excel ได้ทุกเมื่อ",
    ],
    priceFrom: "business-system",
    proofSlugs: ["online-store", "used-car-dealer", "home-inspection-report"],
  },
  {
    id: "line-bot",
    heading: "บอท LINE รับออเดอร์และแจ้งเตือนอัตโนมัติ",
    lead: "ลูกค้าถามราคา สั่งของ และส่งสลิปในแชตเดิม ร้านเห็นคิวงานทั้งหมดในหน้าเดียว",
    bullets: [
      "ส่งรายการราคาให้อัตโนมัติเมื่อลูกค้าทักมา",
      "สร้าง QR พร้อมเพย์ตามยอดจริงของแต่ละออเดอร์",
      "รับสลิปในแชต แล้วรวมเข้าคิวให้ร้านกดอนุมัติ",
      "ส่งต่อให้แอดมินคุยเองได้ทุกเมื่อ",
    ],
    priceFrom: "line-bot",
    proofSlugs: [], // auto_messenger case is not published yet (see Follow-ups)
  },
  {
    id: "mobile-app",
    heading: "แอปมือถือ iOS และ Android",
    lead: "สำหรับร้านที่ลูกค้ากลับมาซื้อซ้ำบ่อย เช่น สะสมแต้ม สั่งล่วงหน้า และรับของที่ร้าน",
    bullets: ["เมนูและตะกร้าสินค้าในแอป", "ระบบสะสมแต้มและแลกของรางวัล", "ใช้ได้ทั้ง iPhone และ Android จากโค้ดชุดเดียว"],
    priceFrom: "mobile-app",
    proofSlugs: [], // coffee app case is not published yet (see Follow-ups)
  },
  {
    id: "ai-clips",
    heading: "รับทำคลิป AI สำหรับร้านค้าและธุรกิจ",
    lead: "มีเรื่องอยากเล่าแต่ไม่อยากออกกล้อง ผมทำเป็นคลิปแนวตั้งให้ อยากได้แนวไหนทักมาคุยกันก่อนได้",
    bullets: [
      "คุยแนวเรื่องกันก่อนเริ่มทำ",
      "ภาพและเสียงพากย์ไทยสร้างด้วย AI ไม่ต้องถ่ายเอง",
      "ไฟล์แนวตั้ง ใช้ลง TikTok, Facebook Reels และ Instagram Reels ได้",
      "มีเรื่องเล่าหลายตอน ทำเป็นซีรีส์ที่แต่ละตอนต่อกันได้",
    ],
    packages: clipPackages,
    proofSlugs: [],
  },
];
