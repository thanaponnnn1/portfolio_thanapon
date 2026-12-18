/**
 * Everything a visitor needs to trust and reach the business. Single source
 * for the header, footer, contact page, JSON-LD and OG cards, so the name,
 * phone and LINE ID are spelled identically everywhere (spec §15 citations).
 */
export const business = {
  brand: "Thnp.Make.Web",
  // Thai spelling not supplied yet; swap in when the owner provides it.
  nameTh: "Thanapon Jianjoho",
  nameEn: "Thanapon Jianjoho",
  province: "นครราชสีมา",
  city: "โคราช",
  phoneDisplay: "063-032-6643",
  phoneHref: "tel:+66630326643",
  email: "wwe12xx@gmail.com",
  // Personal account, owner's choice 2026-12-18. lineUrl is what its QR (public/assets/IMG_9363.png) encodes.
  lineId: "thanapon5678",
  lineUrl: "https://line.me/ti/p/IlxIO2bupJ",
  lineIsOfficial: false,
  hours: "9:00-18:00",
  replyWithin: "2 ชั่วโมง",
  heroProof: "เคยทำให้คลินิกทันตกรรม เต็นท์รถมือสอง ร้านอาหารออนไลน์ และบริษัทตรวจบ้าน ดูผลงานได้ทุกชิ้น",
  avatar: "/images/profile.jpg",
  testimonial: "", // I-13, optional; the Trust block hides itself when empty
} as const;
