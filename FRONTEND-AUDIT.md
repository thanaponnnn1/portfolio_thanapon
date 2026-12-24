# FRONTEND AUDIT: Thnp.Make.Web

วันที่ตรวจ: 2026-12-21 · commit `de9b989` · branch `feat/thai-sales-site`
เกณฑ์: [docs/lawfrontend.md](docs/lawfrontend.md)

ระหว่างตรวจไม่มีการแก้ source code ของแอป ข้อที่ไม่มีหลักฐานเขียนว่า "Not verified"

## 1. Executive Summary

หน้าขายภาษาไทยอยู่ในสภาพดี เปิดเร็ว ไม่ล้นจอในทุกขนาดที่ทดสอบ และ axe ไม่พบข้อผิดตาม WCAG จุดที่ต้องแก้ก่อนคือความปลอดภัยของ Next.js กับฟอร์มติดต่อ ส่วนหน้า `/cv` คุณภาพต่ำกว่าหน้าขายชัดเจน ทั้งการใช้คีย์บอร์ด ความเร็ว และความคมชัดของตัวอักษร

- **คะแนน: 79.5 / 100 (ชั่วคราว)** เพราะยังไม่ได้ทดสอบ Firefox, Safari, มือถือจริง, screen reader และข้อมูลผู้ใช้จริง
- **ข้อค้นพบ:** P0 = 0, P1 = 4, P2 = 9, P3 = 8
- **ผลตัดสิน:** หน้าขายใช้งานต่อได้ แต่ควรแก้ P1 ก่อนเริ่มยิงคนเข้าเว็บ (รายละเอียดในข้อ 25)

4 เรื่องที่ควรแก้ก่อน:

1. Next.js 16.2.12 มีช่องโหว่ระดับ critical ต้องอัปเกรดเป็น 16.4.5 ขึ้นไป (FE-001)
2. ฟอร์มติดต่อลบข้อความที่ลูกค้าพิมพ์ทิ้งเมื่อระบบยังไม่ได้ตั้งค่า และค้างโดยไม่มี timeout (FE-002)
3. หน้าต่างรายละเอียดโปรเจกต์ใน `/cv` ใช้คีย์บอร์ดไม่ได้จริง (FE-003)
4. ข้อความหลักของ `/cv` บนมือถือขึ้นที่ 4.4 วินาที ทดลองแล้วลดเหลือประมาณ 1.5 วินาทีได้ (FE-004)

## 2. Project Overview

| หัวข้อ | รายละเอียด |
|---|---|
| ผลิตภัณฑ์ | เว็บขายบริการทำเว็บและระบบ สำหรับคลินิกและร้านค้าในโคราช (ภาษาไทย) และ CV ภาษาอังกฤษที่ `/cv` |
| เป้าหมายธุรกิจ | ให้คนทัก LINE เพื่อขอราคา ฟอร์มกับโทรศัพท์เป็นช่องทางรอง |
| Framework | Next.js 16.2.12 (App Router, Turbopack), React 19, TypeScript |
| Styling | Tailwind CSS 4 ใช้ token ใน `@theme` ที่ [src/app/globals.css](src/app/globals.css) มี 2 ธีม: ธีมสว่างของหน้าขาย และ `.theme-cyber` ของ `/cv` |
| Motion / 3D | motion, GSAP, Lenis, React Three Fiber (เฉพาะ `/cv`) |
| ข้อมูล | ไฟล์ใน `src/data/` โดย [business.ts](src/data/business.ts) เป็นแหล่งเดียวของข้อมูลติดต่อ |
| การเชื่อมต่อภายนอก | LINE (ลิงก์เพิ่มเพื่อน), อีเมลและ LINE Messaging API ผ่าน `/api/contact`, Umami |
| Quality checks | ESLint, tsc, Vitest, Playwright, Docker build ใน CI |

**Inventory**

- **Layout:** root, `(sales)` และ `/cv`
- **Navigation:** header, footer, เมนูมือถือ 2 แบบ (หน้าขายและ CV), ปุ่ม LINE ลอย
- **ฟอร์ม:** 2 ชุด (`/contact` และ `/cv`) ใช้ API เดียวกัน
- **Overlay:** lightbox ของเคส, หน้าต่างโปรเจกต์ใน CV
- **เส้นทางหลักของผู้ใช้:** หน้าแรก → ผลงานหรือราคา → ทัก LINE, หน้าติดต่อ → ฟอร์ม, CV → รายละเอียดโปรเจกต์ → GitHub

**ข้อกำหนดที่มีเอกสารรองรับ:** `CLAUDE.md`, `docs/launch-checklist.md`, `docs/superpowers/` ไม่มีไฟล์ AGENTS.md, DESIGN.md หรือ PRODUCT.md ในขอบเขตที่ใช้ตรวจ
**สมมติฐานของผู้ตรวจ:** ลูกค้าส่วนใหญ่เปิดจากมือถือ (ยังไม่มีข้อมูล analytics ยืนยัน)

## 3. Audit Scope

ตรวจทุก route ที่เปิดสาธารณะ ทั้งหน้าตา UX, responsive, accessibility (เป้าหมาย WCAG 2.2 AA), การทำงาน, performance, code, design system, SEO และความปลอดภัยเชิงป้องกัน

เว็บจริงตรวจด้วย GET/HEAD เท่านั้น ไม่ได้ส่งฟอร์มจริงและไม่ได้ส่งข้อความหาใคร การตรวจนี้ไม่ใช่การรับรอง WCAG

## 4. Testing Environment

| รายการ | ค่า |
|---|---|
| เครื่อง | Windows 11, RAM 15.6 GB, Intel Iris Xe |
| Node / Chrome | 26.14.0 / 159.0.8154.110 (headless, เปิด GPU) |
| Build | `next build` แล้ว `next start` บน `127.0.0.1:3003` |
| Dev server | ทดสอบแยกต่างหาก ดู FE-013 |
| เครื่องมือ | สคริปต์ Chrome DevTools Protocol, axe-core, การวัดสีจากพิกเซล, npm audit |
| จำลองมือถือช้า | 1.6 Mbps, latency 150 ms, CPU ช้าลง 4 เท่า, จอ 412×823 |

## 5. Tested Pages and Routes

| Route | สถานะ | หมายเหตุ |
|---|---|---|
| `/`, `/services`, `/work`, `/pricing`, `/contact` | 200 | ครบทุกการทดสอบ |
| `/work/dental-clinic-website` | 200 | วัด performance ด้วย |
| `/work/clinic-booking-system`, `/work/used-car-dealer`, `/work/online-store`, `/work/home-inspection-report` | 200 | viewport และ axe |
| `/cv` | 200 | มี `noindex` ตามที่ตั้งใจ |
| URL ที่ไม่มีจริง | 404 | สถานะถูกต้อง |
| `/api/contact` | - | ทดสอบเฉพาะในเครื่อง |

ลิงก์ภายในที่พบ 13 ลิงก์ตอบ 200 ทั้งหมด

## 6. Tested Viewports

- **ขนาดที่กำหนด:** 320×568, 375×812, 390×844, 430×932, 768×1024, 1024×768, 1280×800, 1440×900, 1920×1080, 2560×1440
- **เพิ่มเติม:** 600×900, 900×800 (ช่วงระหว่าง breakpoint) และ 844×390 (แนวนอน)

ทดสอบ 12 หน้า × 13 ขนาด รวม 156 ครั้ง **ไม่มีหน้าไหนเลื่อนแนวนอนที่ขนาดตัวอักษรปกติ** มือถือเป็นการจำลองใน Chrome ไม่ใช่เครื่องจริง

## 7. Audit Coverage

| หมวด | สถานะ | ส่วนที่ขาด |
|---|---|---|
| Visual, Typography | ตรวจแล้ว | - |
| UX, Navigation | ตรวจแล้ว | ไม่ได้ทดสอบกับผู้ใช้จริง |
| Responsive | บางส่วน | มือถือจริง, คีย์บอร์ดเสมือน |
| Accessibility | บางส่วน | screen reader, zoom 200% ของ browser จริง |
| Functional | บางส่วน | การส่งฟอร์มบนเว็บจริง |
| Performance | บางส่วน | Lighthouse รอบนี้, INP, field data |
| Code, Architecture | ตรวจแล้ว | Playwright e2e ไม่ได้รันรอบนี้ |
| Design System, Motion | ตรวจแล้ว | GPU ของมือถือ |
| SEO, Reliability | ตรวจแล้ว | Search Console |
| Browser compatibility | บางส่วน | มีแค่ Chromium, Firefox และ WebKit **Not Evaluated** |

จาก 11 หมวดที่ให้คะแนน มี 7 หมวดที่ตรวจครบตามที่ทำได้ และ 4 หมวดที่ตรวจได้บางส่วน

## 8. Overall Quality Score

**79.5 / 100 (คะแนนชั่วคราว)**

คะแนนนี้คิดจากส่วนที่ทดสอบได้เท่านั้น หน้า `/cv` ดึงคะแนน accessibility และ performance ลงมากที่สุด การหักแต่ละแต้มเป็นดุลยพินิจของผู้ตรวจ แต่ทุกข้ออ้างอิงข้อค้นพบที่มีหลักฐาน

## 9. Category Score Breakdown

| หมวด | เต็ม | ได้ | เหตุผลที่หัก |
|---|---|---|---|
| Visual Design | 15 | 13.5 | −1 การ์ดแพ็กเกจดูแลไม่มีเนื้อหา (FE-010), −0.5 ป้ายบนภาพอ่านยาก (FE-020) |
| Typography and Spacing | 10 | 8.5 | −1 ตัวอักษร 10px ใน CV (FE-009), −0.5 คำไทยถูกตัดบรรทัด (FE-019) |
| UX and Navigation | 10 | 7.5 | −1 LINE ID กดไม่ได้ (FE-005), −0.5 ลิงก์เดโมเสีย (FE-006), −0.5 เมนูมือถือ (FE-014), −0.5 หน้า 404 (FE-015) |
| Responsive Design | 10 | 8 | −1 ตัวอักษร 200% ล้นจอ (FE-011), −1 ปุ่มเล็กใน CV (FE-009) |
| Accessibility | 10 | 5.5 | −2 focus ใน dialog และเมนู (FE-003), −1 contrast (FE-007), −0.5 error ของฟอร์ม (FE-008), −1 โครงสร้าง ARIA และ skip link (FE-016) |
| Functional Correctness | 10 | 8.5 | −1.5 ฟอร์มทิ้งข้อความและไม่มี timeout (FE-002) |
| Performance | 10 | 8 | −2 LCP ของ `/cv` (FE-004) |
| Code Quality and Architecture | 10 | 7 | −2 dependency มีช่องโหว่ (FE-001), −0.5 dev server (FE-013), −0.5 ข้อมูลซ้ำหลายที่ (FE-018) |
| Design System Consistency | 5 | 4.5 | −0.5 dialog สองแบบทำงานไม่เหมือนกัน (FE-003) |
| Motion and Interaction | 5 | 4.5 | −0.5 animation ซ่อนเนื้อหาจนกว่า JavaScript จะพร้อม (FE-004) |
| SEO and Reliability | 5 | 4 | −0.5 security headers (FE-017), −0.5 metadata ของ 404 และ `og:url` (FE-015) |
| **รวม** | **100** | **79.5** | |

## 10. Critical Findings

ไม่พบ P0 ที่ยืนยันได้

มี 1 เรื่องที่อาจเป็น P0 แต่ยังไม่ได้ตรวจ: **ฟอร์มบนเว็บจริงส่งถึงเจ้าของหรือไม่ (Not verified)** ถ้า production ยังไม่ได้ตั้งค่าทั้งอีเมลและ LINE API ฟอร์มจะรับลูกค้าไม่ได้เลย ดู FE-002

## 11. High-Priority Findings

### [P1] FE-001 — Next.js 16.2.12 มีช่องโหว่ระดับ critical

- **Category:** Security, Dependency
- **Location:** ทั้งเว็บ
- **Viewport:** ทุกขนาด
- **File:** [package.json](package.json), `package-lock.json`
- **Evidence:** [npm-audit.json](frontend-audit/reports/npm-audit.json) พบ 7 แพ็กเกจ (critical 2, high 4, moderate 1)
- **Observed behavior:** เวอร์ชันที่ติดตั้งอยู่ในช่วงที่ได้รับผลกระทบ (ถึง 16.4.4)
- **Expected behavior:** ไม่มีช่องโหว่ critical หรือ high ใน dependency ที่ใช้จริง
- **Steps to reproduce:** `npm audit --omit=dev`
- **User impact:** ขึ้นกับที่ที่รัน ดูตารางด้านล่าง ความเสี่ยงจริงบน Vercel **Not verified**
- **Root cause:** ยืนยันแล้ว เวอร์ชันใน lockfile เก่ากว่าตัวที่แก้
- **Recommended fix:** อัปเกรด `next` เป็น 16.4.5 ขึ้นไป แล้วรัน `npm audit fix` ตรวจ diff ของ lockfile ก่อน commit ระหว่างนี้อย่าเปิด `next start` บนเครื่อง Windows ให้เครื่องอื่นเข้าถึง
- **Estimated effort:** เล็ก (package.json และ lockfile) แต่ต้องทดสอบซ้ำทั้งเว็บ
- **Acceptance criteria:** `npm audit --omit=dev` ไม่มี critical หรือ high และ typecheck, test, build ผ่าน
- **Confidence:** สูงเรื่องเวอร์ชัน ปานกลางเรื่องผลกระทบบน production

| Advisory | เรื่อง | เกี่ยวกับเว็บนี้แค่ไหน |
|---|---|---|
| GHSA-p293-qw3h-jr36 | รันโค้ดจากระยะไกล เมื่อโฮสต์บน Windows | เกี่ยวเมื่อเปิด server บนเครื่องนี้ |
| GHSA-2xp9-vwfh-vxw4 | การแปลงภาพ AVIF | เปิด AVIF ไว้ที่ [next.config.ts:10](next.config.ts#L10) |
| GHSA-2464-fhr4-w9xw | การแปลงภาพบน Linux (glibc) | อาจเกี่ยวกับ Docker, Vercel **Not verified** |
| GHSA-vcvr-r3jv-pc5j | `next/og` กับค่า SVG จากผู้โจมตี | น่าจะต่ำ การ์ด OG เป็นข้อความคงที่ |
| GHSA-673q-mjm6-r5xr | `use cache` | ไม่พบการใช้งาน |

### [P1] FE-002 — ฟอร์มติดต่อทิ้งข้อความของลูกค้า และค้างได้ไม่จำกัดเวลา

- **Category:** Functional, UX
- **Location:** `/contact`, component `LeadForm`
- **Viewport:** ทุกขนาด
- **File:** [LeadForm.tsx:18](src/components/contact/LeadForm.tsx#L18), [LeadForm.tsx:36](src/components/contact/LeadForm.tsx#L36), [LeadForm.tsx:47](src/components/contact/LeadForm.tsx#L47)
- **Evidence:** [interaction.json](frontend-audit/reports/interaction.json) (`formReal`, `formMocks`), [ภาพหลังส่ง](frontend-audit/screenshots/state-form-unconfigured.webp)
- **Observed behavior:**
  - ถ้า API ตอบ `not_configured` ฟอร์มทั้งชุดหายไป ข้อความที่พิมพ์หายด้วย
  - ถ้า server ไม่ตอบ ปุ่มค้างที่ "กำลังส่ง…" และกดไม่ได้ ยังค้างอยู่เมื่อครบ 12 วินาทีที่ทดสอบ
  - ข้อความ "ลองทัก LINE แทน" ไม่มีลิงก์ LINE ให้กด
  - ช่องติดต่อรับค่าที่มีแค่ 1 ตัวอักษร
- **Expected behavior:** ข้อความที่พิมพ์ต้องอยู่ครบทุกกรณีที่ส่งไม่สำเร็จ และมีทางไปต่อที่กดได้
- **Steps to reproduce:** รันแบบไม่ตั้งค่า key แล้วเปิด `/contact` กรอกฟอร์มและกดส่ง
- **User impact:** ลูกค้าที่พิมพ์รายละเอียดยาวต้องพิมพ์ใหม่ใน LINE และอาจเลิกติดต่อ
- **Root cause:** ยืนยันแล้ว บรรทัด 36 return แทนฟอร์มทั้งชุด และ `fetch` ไม่มี `signal`
- **Recommended fix:** คงฟอร์มไว้และแสดงข้อความพร้อมปุ่ม LINE เหนือปุ่มส่ง เพิ่มปุ่มคัดลอกข้อความ ใส่ `AbortSignal.timeout(15000)` และตรวจรูปแบบช่องติดต่อขั้นต่ำ
- **Estimated effort:** เล็ก (LeadForm.tsx, lead.ts)
- **Acceptance criteria:** ในกรณี 503, 502, offline และไม่ตอบ ข้อความยังอยู่ ปุ่มกลับมากดได้ภายใน 15 วินาที และมีลิงก์ LINE
- **Confidence:** สูง (ในเครื่อง) ส่วนสถานะบนเว็บจริง **Not verified**

### [P1] FE-003 — Dialog และเมนูใน `/cv` ไม่จัดการ focus

- **Category:** Accessibility (WCAG 2.4.3, 2.4.11), Component architecture
- **Location:** `/cv`, `ProjectModal` และเมนูมือถือ
- **Viewport:** dialog ที่ 1280, เมนูที่ 390
- **File:** [ProjectModal.tsx:74-107](src/components/cv/ProjectModal.tsx#L74-L107), [Nav.tsx:29-44](src/components/cv/Nav.tsx#L29-L44)
- **Evidence:** `cvModal.tabSequence` และ `cvMenu.seq` ใน [interaction.json](frontend-audit/reports/interaction.json), [ภาพ](frontend-audit/screenshots/state-cv-modal-focus-behind.webp)
- **Observed behavior:** เปิด dialog แล้ว focus ยังอยู่หน้าหลัง กด Tab 8 ครั้ง ไปโดนปุ่มที่ถูกบังทั้ง 8 ครั้ง ส่วนเมนูมือถือ focus หลุดไปหน้าหลังหลังรายการที่ 7
- **Expected behavior:** focus เข้า dialog, วนอยู่ข้างใน และกลับไปที่ปุ่มเดิมเมื่อปิด
- **Steps to reproduce:** เปิด `/cv` กด Enter ที่ "Case study" แล้วกด Tab
- **User impact:** คนที่ใช้คีย์บอร์ดเข้าไม่ถึงปุ่มใน dialog อย่างเป็นลำดับ ใช้ได้แค่ Escape
- **Root cause:** ยืนยันแล้ว effect มีแค่ Escape และล็อก scroll
- **Recommended fix:** ใช้วิธีเดียวกับ [Lightbox.tsx:21-48](src/components/ui/Lightbox.tsx#L21-L48) ซึ่งผ่านการทดสอบครบ หรือใช้ `<dialog>` ของ browser
- **Estimated effort:** กลาง (2 component)
- **Acceptance criteria:** กด Tab 20 ครั้ง focus ไม่ออกจาก dialog และปิดแล้วกลับไปที่ปุ่มเดิม
- **Confidence:** สูง

### [P1] FE-004 — ข้อความหลักของ `/cv` ขึ้นช้า เพราะถูกซ่อนไว้จนกว่า JavaScript จะทำงาน

- **Category:** Performance, Motion
- **Location:** `/cv` ส่วน Hero และทุก section ที่ใช้ `Reveal`
- **Viewport:** 412×823 จำลองมือถือช้า
- **File:** [Hero.tsx:9-12](src/components/cv/Hero.tsx#L9-L12), [Reveal.tsx:18](src/components/ui/Reveal.tsx#L18)
- **Evidence:** [performance-lab.json](frontend-audit/reports/performance-lab.json), [cv-lcp-experiment.json](frontend-audit/reports/cv-lcp-experiment.json), [ภาพเมื่อปิด JavaScript](frontend-audit/screenshots/mode-nojs-cv.webp)
- **Observed behavior:** LCP 4,364 ถึง 4,464 ms ทั้งที่ FCP คือ 1,396 ms และเมื่อปิด JavaScript มี 53 element ที่มองไม่เห็น
- **Expected behavior:** LCP ไม่เกิน 2,500 ms และอ่านเนื้อหาได้แม้ JavaScript ไม่ทำงาน
- **Steps to reproduce:** เปิด `/cv` แบบจำลองเน็ตและ CPU ตามข้อ 4
- **User impact:** ผู้ว่าจ้างที่เปิด CV จากมือถือช้าเห็นหน้าเกือบว่างราว 3 วินาที
- **Root cause:** ยืนยันด้วยการทดลอง ใช้ build เดียวกัน แต่ให้ CSS แสดงข้อความทันที LCP เหลือ 1,432 ถึง 1,520 ms (3 รอบ) จากปกติ 4,372 ถึง 4,512 ms
- **Recommended fix:** ให้ข้อความใน Hero แสดงตั้งแต่ HTML แรก ถ้าอยากได้ animation ให้ใช้ CSS แบบ `.reveal` ของหน้าขาย หรือขยับตำแหน่งโดยไม่เริ่มที่ opacity 0
- **Estimated effort:** กลาง (Hero.tsx และ Reveal.tsx)
- **Acceptance criteria:** LCP ค่ากลาง 3 รอบไม่เกิน 2,500 ms และปิด JavaScript แล้วไม่มีข้อความที่ซ่อนอยู่
- **Confidence:** สูง

## 12. Medium-Priority Findings

### [P2] FE-005 — LINE ID กดไม่ได้ ทั้งที่เบอร์โทรกับอีเมลกดได้

- **Category:** UX, Conversion
- **Location:** `/contact` และ footer ของทุกหน้าขาย
- **Viewport:** ทุกขนาด
- **File:** [contact/page.tsx:34](src/app/(sales)/contact/page.tsx#L34), [SiteFooter.tsx:38-41](src/components/site/SiteFooter.tsx#L38-L41)
- **Evidence:** `lineOnContact` และ `footerPills` ใน [misc.json](frontend-audit/reports/misc.json)
- **Observed behavior:** LINE เป็นข้อความธรรมดา แต่ใน footer มีหน้าตาเหมือนปุ่มข้างๆ
- **Expected behavior:** ช่องทางหลักของธุรกิจกดได้เหมือนช่องทางอื่น
- **Steps to reproduce:** เปิด `/contact` แล้วแตะที่ LINE ID
- **User impact:** คนที่แตะแล้วไม่มีอะไรเกิดขึ้นอาจคิดว่าเว็บเสีย แต่ยังมีปุ่ม LINE สีเขียวอื่นในหน้า
- **Root cause:** ยืนยันแล้ว ใช้ `<dd>` และ `<span>` แทนลิงก์
- **Recommended fix:** ใช้ลิงก์จาก [line-links.ts](src/lib/line-links.ts) ทั้งสองจุด
- **Estimated effort:** เล็ก (2 ไฟล์)
- **Acceptance criteria:** ทั้งสองจุดเปิดหน้าเพิ่มเพื่อน LINE และใช้คีย์บอร์ดได้
- **Confidence:** สูง

### [P2] FE-006 — ลิงก์ Live demo ใน CV เปิดไม่ได้

- **Category:** Functional
- **Location:** `/cv` โปรเจกต์ DevOps
- **Viewport:** ทุกขนาด
- **File:** [projects.ts:211](src/data/projects.ts#L211)
- **Evidence:** เรียกแล้ว timeout 2 ครั้งในวันที่ตรวจ
- **Observed behavior:** หน้าเดโมไม่ตอบ ลิงก์เป็น HTTP ไปยัง IP ตรงๆ
- **Expected behavior:** เดโมเปิดได้ หรือไม่แสดงลิงก์
- **Steps to reproduce:** กดลิงก์ live ของโปรเจกต์ DevOps
- **User impact:** ผู้ว่าจ้างเห็นลิงก์เสียในโปรเจกต์ที่ใช้โชว์งาน DevOps
- **Root cause:** Not verified (อาจปิดเครื่อง EC2 ไปแล้ว)
- **Recommended fix:** เปิดเดโมใหม่หลังโดเมน HTTPS หรือลบ `live` ออก
- **Estimated effort:** เล็ก (1 บรรทัด ถ้าลบ)
- **Acceptance criteria:** ทุกลิงก์ภายนอกใน `/cv` ตอบ 200
- **Confidence:** สูงว่าเข้าไม่ได้จากเครื่องที่ตรวจ

### [P2] FE-007 — ตัวอักษรสีจางใน `/cv` contrast ต่ำ

- **Category:** Accessibility (WCAG 1.4.3), Color
- **Location:** `/cv` ทุก section
- **Viewport:** ทุกขนาด
- **File:** [globals.css:55](src/app/globals.css#L55)
- **Evidence:** [axe.json](frontend-audit/reports/axe.json) พบ 16 จุด (54 จุดเมื่อเปิด dialog), [contrast-pixels.json](frontend-audit/reports/contrast-pixels.json)
- **Observed behavior:** `#55606e` บนพื้นเข้ม ได้ประมาณ 3.1:1
- **Expected behavior:** อย่างน้อย 4.5:1 สำหรับตัวอักษรขนาดปกติ
- **Steps to reproduce:** รัน axe ที่ `/cv`
- **User impact:** ป้ายกำกับและวันที่ขนาดเล็กอ่านยาก โดยเฉพาะบนมือถือกลางแจ้ง
- **Root cause:** ยืนยันแล้ว token `--color-ink-faint` ของ `.theme-cyber` เข้มเกินไป
- **Recommended fix:** ปรับ token ตัวเดียวให้สว่างขึ้นจน axe ผ่าน
- **Estimated effort:** เล็ก (1 token) แล้วดูภาพรวมซ้ำ
- **Acceptance criteria:** axe ไม่พบ color-contrast ทั้งหน้าปกติและตอนเปิด dialog
- **Confidence:** สูง

### [P2] FE-008 — ข้อผิดพลาดของฟอร์มไม่ผูกกับช่องที่ผิด

- **Category:** Accessibility (WCAG 3.3.1)
- **Location:** `/contact` และฟอร์มใน `/cv`
- **Viewport:** ทุกขนาด
- **File:** [LeadForm.tsx:40-47](src/components/contact/LeadForm.tsx#L40-L47), [cv/Contact.tsx:102](src/components/cv/Contact.tsx#L102), [route.ts:30-60](src/app/api/contact/route.ts#L30-L60)
- **Evidence:** `formReal.empty` ใน [interaction.json](frontend-audit/reports/interaction.json), [ภาพ](frontend-audit/screenshots/state-form-error.webp)
- **Observed behavior:** ส่งฟอร์มเปล่าแล้วมีข้อความเตือน แต่ไม่มี `aria-invalid` และ focus หลุดไปที่ body ส่วนฟอร์มภาษาอังกฤษใน `/cv` ใช้ข้อความจาก API ที่เป็นภาษาไทย (อ่านจาก source)
- **Expected behavior:** focus ไปช่องแรกที่ผิด และข้อความผูกกับช่องนั้น ในภาษาของหน้า
- **Steps to reproduce:** กดส่งฟอร์มเปล่าที่ `/contact`
- **User impact:** บนมือถือผู้ใช้ต้องหาเองว่าช่องไหนผิด
- **Root cause:** ยืนยันแล้ว ใช้ `noValidate` โดยไม่มีการตรวจฝั่งหน้าเว็บ และ API ส่งข้อความแทนรหัส
- **Recommended fix:** ให้ API ส่งรหัสและชื่อช่อง แล้วแต่ละฟอร์มแปลเอง ใส่ `aria-invalid`, `aria-describedby` และย้าย focus
- **Estimated effort:** กลาง (4 ไฟล์ รวม test)
- **Acceptance criteria:** ฟอร์มเปล่าทำให้ focus ไปที่ช่องชื่อ และ `/cv` ไม่แสดงภาษาไทย
- **Confidence:** สูงสำหรับ `/contact` ปานกลางสำหรับ `/cv`

### [P2] FE-009 — ตัวอักษรและพื้นที่กดใน `/cv` เล็กเกินไปบนมือถือ

- **Category:** Responsive, Accessibility (WCAG 2.5.8)
- **Location:** `/cv`
- **Viewport:** 390×844
- **File:** [ProjectCard.tsx:58](src/components/cv/ProjectCard.tsx#L58), [ProjectCard.tsx:97](src/components/cv/ProjectCard.tsx#L97), [cv/Contact.tsx:39](src/components/cv/Contact.tsx#L39)
- **Evidence:** [viewport-matrix-cv.json](frontend-audit/reports/viewport-matrix-cv.json)
- **Observed behavior:** ปุ่ม "Case study" ขนาด 95×16px ลิงก์ติดต่อสูง 20px และมี 49 จุดที่ต่ำกว่า 44px ตัวอักษรเล็กสุด 10px
- **Expected behavior:** อย่างน้อย 24×24px ตาม WCAG 2.2 AA หน้าขายของเว็บนี้ใช้ 44px อยู่แล้ว
- **Steps to reproduce:** เปิด `/cv` ที่ 390px แล้ววัดปุ่ม
- **User impact:** แตะพลาดง่ายและอ่านยาก
- **Root cause:** ยืนยันแล้ว ปุ่มไม่มี padding หรือ min-height ส่วนข้อยกเว้นเรื่องระยะห่างของ WCAG 2.5.8 **Not verified**
- **Recommended fix:** ใส่ `min-h-11` ให้ลิงก์และปุ่มหลัก และใช้ตัวอักษรอย่างน้อย 12px
- **Estimated effort:** กลาง (หลาย component ใน cv)
- **Acceptance criteria:** ที่ 390px ไม่มีปุ่มหรือลิงก์หลักที่ต่ำกว่า 24px และการกระทำหลักสูง 44px
- **Confidence:** สูง

### [P2] FE-010 — แพ็กเกจดูแลรายเดือนมีแต่ชื่อกับราคา

- **Category:** Content, Conversion
- **Location:** `/pricing`
- **Viewport:** ทุกขนาด
- **File:** [pricing.ts:22-26](src/data/pricing.ts#L22-L26), [pricing/page.tsx:47-58](src/app/(sales)/pricing/page.tsx#L47-L58)
- **Evidence:** [ภาพ](frontend-audit/screenshots/full/pricing-1440.webp) และ `includes: []` ทั้ง 3 แพ็กเกจ
- **Observed behavior:** Basic 1,500, Standard 3,500 และ Pro 8,900 บาทต่อเดือน โดยไม่บอกว่าได้อะไร
- **Expected behavior:** ลูกค้าเทียบแพ็กเกจได้จากหน้าเว็บ
- **Steps to reproduce:** เปิด `/pricing` เลื่อนถึง "ค่าดูแลรายเดือน"
- **User impact:** ลูกค้าตัดสินใจไม่ได้ และราคาต่างกันเกือบ 6 เท่าโดยไม่มีเหตุผลรองรับ
- **Root cause:** ยืนยันแล้ว ข้อมูลยังว่าง ต้องให้เจ้าของกำหนด
- **Recommended fix:** เจ้าของระบุสิ่งที่รวมในแต่ละแพ็กเกจ ถ้ายังไม่พร้อมให้แสดงแค่ "เริ่มต้น 1,500 บาท/เดือน"
- **Estimated effort:** เล็ก (1 ไฟล์) หลังได้ข้อมูล
- **Acceptance criteria:** ทุกแพ็กเกจที่แสดงมีรายการสิ่งที่ได้
- **Confidence:** สูง

### [P2] FE-011 — ขยายตัวอักษร 200% แล้วหน้าล้นจอมือถือ

- **Category:** Responsive, Accessibility (WCAG 1.4.4, 1.4.10)
- **Location:** ทุกหน้าที่ทดสอบ (หน้าขาย 5 หน้า และ `/cv`)
- **Viewport:** 390 กว้าง, root font-size 200%
- **File:** [SiteHeader.tsx:26-33](src/components/site/SiteHeader.tsx#L26-L33)
- **Evidence:** `modes` ใน [interaction.json](frontend-audit/reports/interaction.json)
- **Observed behavior:** หน้าขายเลื่อนแนวนอนได้ 80px และ `/cv` 207px ที่ความกว้าง 1280 ไม่ล้น แต่คำว่า "ผลงาน" ในเมนูถูกตัดเป็นสองบรรทัด ([ภาพ](frontend-audit/screenshots/mode-text200-home.webp))
- **Expected behavior:** ขยายตัวอักษรแล้วไม่ต้องเลื่อนแนวนอน
- **Steps to reproduce:** ตั้ง root font-size เป็น 200% ที่ความกว้าง 390px
- **User impact:** ผู้ใช้สายตายาวที่ตั้งตัวอักษรใหญ่ใช้งานลำบาก
- **Root cause:** น่าจะมาจากชื่อแบรนด์ใน header ที่ไม่ยอมหดตัว (สคริปต์ชี้คำว่า "Web" ทุกหน้า) ส่วนของ `/cv` คือชื่อขนาดใหญ่ใน Hero
- **Recommended fix:** ให้ชื่อแบรนด์หดหรือซ่อนเหลือแค่โลโก้เมื่อที่ไม่พอ และจำกัดขนาดหัวข้อของ `/cv` ด้วย `clamp()` อย่าแก้ด้วย `overflow-x: hidden`
- **Estimated effort:** เล็กถึงกลาง
- **Acceptance criteria:** ตัวอักษร 200% ที่ 390px ไม่มีการเลื่อนแนวนอน
- **Confidence:** สูงเรื่องอาการ ปานกลางเรื่องสาเหตุ

### [P2] FE-012 — ข้อความ "Google ให้คะแนน SEO เต็ม 100" อาจทำให้เข้าใจผิด

- **Category:** Content, Trust
- **Location:** หน้าแรกและเคสเว็บคลินิกทันตกรรม
- **Viewport:** ทุกขนาด
- **File:** [Problems.tsx:10](src/components/home/Problems.tsx#L10), [cases.ts:39](src/data/cases.ts#L39)
- **Evidence:** ข้อมูลต้นทางระบุว่าเป็น "SEO (Lighthouse)" ที่ [cases.ts:57](src/data/cases.ts#L57)
- **Observed behavior:** วางคู่กับหัวข้อ "ค้น Google แล้วไม่เจอร้าน" จึงอ่านได้ว่า Google จัดอันดับให้เต็ม
- **Expected behavior:** บอกชัดว่าเป็นคะแนนตรวจเทคนิคจาก Lighthouse ไม่ใช่อันดับการค้นหา
- **Steps to reproduce:** อ่านการ์ดแรกของ "ปัญหาที่แก้ให้" ในหน้าแรก
- **User impact:** ลูกค้าอาจคาดหวังอันดับที่ไม่ได้สัญญาไว้ และกลายเป็นข้อโต้แย้งภายหลัง
- **Root cause:** ยืนยันแล้ว ถ้อยคำละที่มาของคะแนน ตัวเลขเองมีแหล่งอ้างอิงถูกต้อง
- **Recommended fix:** เปลี่ยนเป็น "ผ่านการตรวจ SEO ของ Lighthouse 100 คะแนน" เหมือนที่ป้ายใน Hero เขียนว่า "วัดด้วย Lighthouse"
- **Estimated effort:** เล็ก (2 ข้อความ)
- **Acceptance criteria:** ทุกจุดที่แสดงเลข 100 มีคำว่า Lighthouse กำกับ
- **Confidence:** สูงเรื่องข้อความ ผลต่อลูกค้าเป็นการประเมิน

### [P2] FE-013 — `npm run dev` กินแรมจนหมด เมื่อเปิดโฟลเดอร์ด้วย `d:\` ตัวเล็ก

- **Category:** Developer experience, Reliability
- **Location:** dev server เท่านั้น ไม่กระทบเว็บจริง
- **Viewport:** ไม่เกี่ยว
- **File:** ไม่ใช่โค้ดของแอป (Turbopack ใน Next.js 16.2.12)
- **Evidence:** [dev-server.txt](frontend-audit/reports/dev-server.txt)
- **Observed behavior:**
  - รันจาก `D:\` 2 รอบ: worker 1 ตัว ทำงานปกติ
  - รันจาก `d:\` รอบแรก: worker 554 ตัว ใช้ 15.5 GB และหน่วยความจำหมด
  - รันจาก `d:\` รอบสองแบบมีตัวคุม: worker 56 ตัวภายใน 5 วินาที แล้วถูกหยุด
- **Expected behavior:** ใช้ worker จำนวนน้อยไม่ว่าจะพิมพ์ path แบบไหน
- **Steps to reproduce:** `cd /d d:\thanapon\portfolio_thanapon` แล้ว `npm run dev` และเปิดหน้าแรก (ระวังเครื่องค้าง)
- **User impact:** เครื่องของผู้พัฒนาค้าง และ worker ไม่ปิดเองหลังหยุด server
- **Root cause:** ยืนยันแล้วว่าตัวแปรคือตัวพิมพ์ของไดรฟ์ ส่วนกลไกภายใน Turbopack **Not verified**
- **Recommended fix:** เปิดโฟลเดอร์ผ่าน `D:\` ตัวใหญ่ แล้วทดสอบซ้ำหลังอัปเกรด Next.js (FE-001)
- **Estimated effort:** เล็ก
- **Acceptance criteria:** หลังอัปเกรด รันจาก `d:\` แล้ว worker ไม่เกิน 10 ตัวใน 30 วินาที
- **Confidence:** สูง

## 13. Low-Priority Findings

### [P3] FE-014 — เมนูมือถือของหน้าขายไม่ปิดเมื่อกด Escape

- **Category:** Interaction, Accessibility
- **Location / Viewport:** ทุกหน้าขาย, ต่ำกว่า 768px
- **File:** [SiteHeader.tsx:57-84](src/components/site/SiteHeader.tsx#L57-L84)
- **Evidence:** `mobileMenu.stillOpenAfterEscape: true` ใน [interaction.json](frontend-audit/reports/interaction.json)
- **Observed behavior:** กด Escape แล้วเมนูยังเปิด และในเมนูไม่มีปุ่ม LINE (ปุ่ม LINE ลอยยังแสดงอยู่)
- **Expected behavior:** Escape ปิดเมนูและคืน focus เหมือน overlay อื่นของเว็บ
- **Steps to reproduce:** ที่ 390px เปิดเมนูแล้วกด Escape
- **User impact:** น้อย กระทบคนที่ใช้คีย์บอร์ดกับจอแคบ
- **Root cause:** ยืนยันแล้ว ไม่มีตัวจับปุ่ม
- **Recommended fix:** เพิ่มการจับ Escape การเพิ่มปุ่ม LINE ในเมนูเป็นทางเลือก
- **Estimated effort:** เล็ก
- **Acceptance criteria:** Escape ปิดเมนู และ focus กลับไปที่ปุ่มเมนู
- **Confidence:** สูง

### [P3] FE-015 — หน้า 404 และ metadata ยังไม่ครบ

- **Category:** SEO, UX
- **Location / Viewport:** URL ที่ไม่มีจริง และหน้าขายทั้งหมด (`og:url`), ทุกขนาด
- **File:** [not-found.tsx](src/app/not-found.tsx), [layout.tsx:18](src/app/layout.tsx#L18)
- **Evidence:** `notFound` ใน [misc.json](frontend-audit/reports/misc.json), [ภาพ](frontend-audit/screenshots/full/no-such-page-1440.webp)
- **Observed behavior:** 404 ใช้ title ของหน้าแรก มีทั้ง `noindex` และ `index, follow` ไม่มี header และมีทางไปต่อแค่ลิงก์เดียว ส่วนหน้าขายไม่มี `og:url`
- **Expected behavior:** title เป็นของ 404, robots ค่าเดียว และมีทางไปหน้าผลงานหรือ LINE
- **Steps to reproduce:** เปิด `/no-such-page`
- **User impact:** น้อย สถานะ HTTP 404 ถูกต้องอยู่แล้ว
- **Root cause:** ยืนยันแล้ว ไฟล์ไม่มี `metadata` และอยู่นอก layout `(sales)`
- **Recommended fix:** เพิ่ม metadata และลิงก์ไปผลงาน ราคา LINE
- **Estimated effort:** เล็ก
- **Acceptance criteria:** title ไม่ซ้ำหน้าแรก มี robots เดียว และมี `og:url` ในหน้าขาย
- **Confidence:** สูง

### [P3] FE-016 — โครงสร้างสำหรับ screen reader ยังไม่ครบ

- **Category:** Accessibility (WCAG 1.3.1, 2.4.1, 4.1.2)
- **Location / Viewport:** ทั้งเว็บ (skip link) และ `/cv`, ทุกขนาด
- **File:** [Projects.tsx:41-73](src/components/cv/Projects.tsx#L41-L73), [Credentials.tsx:31-34](src/components/cv/Credentials.tsx#L31-L34), [FloatingLine.tsx:6](src/components/site/FloatingLine.tsx#L6)
- **Evidence:** [axe.json](frontend-audit/reports/axe.json) (`list` 2, `listitem` 5), `cvExtras` ใน [interaction.json](frontend-audit/reports/interaction.json)
- **Observed behavior:** ไม่มี skip link, ตัวกรองใช้ `role="tab"` แต่ไม่มี tabpanel และลูกศรไม่ทำงาน, มี `div` คั่นระหว่าง `ul` กับ `li`, ปุ่ม LINE ลอยอยู่นอก landmark
- **Expected behavior:** role ตรงกับพฤติกรรม และข้ามเมนูได้
- **Steps to reproduce:** รัน axe ที่ `/cv` และกดลูกศรที่ตัวกรอง
- **User impact:** screen reader อาจบอกจำนวนรายการผิดและบอกวิธีใช้ผิด (คาดการณ์จากมาตรฐาน ยังไม่ได้ทดสอบกับ screen reader)
- **Root cause:** ยืนยันแล้วจาก source
- **Recommended fix:** เปลี่ยนตัวกรองเป็นปุ่มธรรมดาที่มี `aria-pressed`, ให้ `Reveal` เลือก element เป็น `li` ได้ และเพิ่ม skip link
- **Estimated effort:** กลาง
- **Acceptance criteria:** axe ไม่พบ `list` และ `listitem` และ Tab แรกของทุกหน้าคือ skip link
- **Confidence:** สูง

### [P3] FE-017 — เว็บจริงไม่มี security headers พื้นฐาน

- **Category:** Security, Reliability
- **Location / Viewport:** ทุกหน้าของเว็บจริง, ไม่เกี่ยวกับขนาดจอ
- **File:** [next.config.ts:14-20](next.config.ts#L14-L20)
- **Evidence:** HEAD request ในวันที่ตรวจ มี HSTS แต่ไม่มี CSP, X-Content-Type-Options, Referrer-Policy, X-Frame-Options และ Permissions-Policy
- **Observed behavior:** เว็บอื่นนำหน้านี้ไปใส่ใน iframe ได้
- **Expected behavior:** มี header ป้องกันพื้นฐาน
- **Steps to reproduce:** `curl -I` ที่เว็บจริง
- **User impact:** ต่ำ เว็บไม่มีระบบ login
- **Root cause:** ยืนยันแล้ว `headers()` ตั้งแค่ noindex ของ `/cv`
- **Recommended fix:** เพิ่ม `nosniff`, `strict-origin-when-cross-origin` และ `frame-ancestors 'self'` ก่อน ส่วน CSP เต็มให้เริ่มแบบ report-only
- **Estimated effort:** เล็ก
- **Acceptance criteria:** header ทั้ง 3 ตัวแสดงบนเว็บจริง และไม่มี error ใน console
- **Confidence:** สูง

### [P3] FE-018 — ข้อมูลเดียวกันถูกเขียนซ้ำหลายที่ และมีจุดเล็กๆ ใน API

- **Category:** Maintainability
- **Location / Viewport:** source code, ไม่เกี่ยวกับขนาดจอ
- **File:** [layout.tsx:17](src/app/(sales)/layout.tsx#L17), [faq.ts](src/data/faq.ts), [pricing.ts:28-36](src/data/pricing.ts#L28-L36), [route.ts:14-28](src/app/api/contact/route.ts#L14-L28)
- **Evidence:** อ่านจาก source
- **Observed behavior:** เบอร์โทรใน JSON-LD เขียนตรงๆ ขัดกับกติกาใน CLAUDE.md, FAQ เขียนราคาและเงื่อนไข (40%, 90 วัน, 1,500, 20,000, 3,500) ซ้ำกับ pricing.ts และ map ของ rate limit ไม่เคยลบ IP เก่า
- **Expected behavior:** แก้ราคาหรือเบอร์ที่เดียวแล้วเปลี่ยนทุกที่
- **Steps to reproduce:** ค้นหาตัวเลขข้างต้นใน `src/`
- **User impact:** ถ้าเปลี่ยนราคาแล้วลืม FAQ ลูกค้าจะเห็นราคาขัดกัน ปัจจุบันยังตรงกัน
- **Root cause:** ยืนยันแล้ว
- **Recommended fix:** ให้ FAQ และ JSON-LD ดึงค่าจาก `pricing.ts` และ `business.ts` และลบ IP ที่หมดอายุออกจาก map
- **Estimated effort:** เล็ก (4 ไฟล์)
- **Acceptance criteria:** มี test ที่ล้มเหลวเมื่อราคาใน FAQ ไม่ตรงกับ pricing.ts หรือ FAQ สร้างจากค่าเดียวกัน
- **Confidence:** สูง

### [P3] FE-019 — คำไทยบางคำถูกแยกคนละบรรทัด

- **Category:** Typography
- **Location / Viewport:** `/services` ("ร้าน/ค้า"), `/work` ("ทุก/ชิ้น"), หน้าแรก ("หลาย/ไฟล์"), พบในบางขนาด
- **File:** Not verified เป็นรายบรรทัด
- **Evidence:** ภาพใน [screenshots/full](frontend-audit/screenshots/full) เช่น [หน้าแรก 768](frontend-audit/screenshots/full/home-768.webp)
- **Observed behavior:** วลีที่ควรอยู่ด้วยกันถูกตัดท้ายบรรทัด ไม่พบสระหรือวรรณยุกต์ถูกตัดหาย
- **Expected behavior:** หัวข้อสั้นๆ ตัดบรรทัดตามวลี
- **Steps to reproduce:** ดูภาพข้างต้น
- **User impact:** น้อย เป็นเรื่องความเรียบร้อย
- **Root cause:** น่าจะเป็นการตัดคำไทยของ browser ซึ่งตัดตามคำ ไม่ใช่ตามวลี
- **Recommended fix:** ห่อวลีสำคัญในหัวข้อด้วย `whitespace-nowrap` เฉพาะจุด
- **Estimated effort:** เล็ก
- **Acceptance criteria:** วลี 3 จุดนี้ไม่ถูกแยกที่ 390, 768 และ 1440
- **Confidence:** สูงเรื่องอาการ

### [P3] FE-020 — ภาพและป้ายในการ์ดโปรเจกต์ของ CV ยังไม่เรียบร้อย

- **Category:** Visual, Assets
- **Location / Viewport:** `/cv` ส่วน Projects, 390 และ 1280 ขึ้นไป
- **File:** [ProjectCard.tsx:58](src/components/cv/ProjectCard.tsx#L58)
- **Evidence:** [cv-1440](frontend-audit/screenshots/full/cv-1440.webp), [dialog](frontend-audit/screenshots/state-cv-modal-focus-behind.webp)
- **Observed behavior:** ป้ายหมวดหมู่อ่านยากเมื่อทับภาพสว่าง และภาพหน้าจอโปรเจกต์คลังสินค้าติดแถบที่อยู่ซึ่งเป็น IP วงใน กับไอคอน dev ของ Next.js
- **Expected behavior:** ป้ายอ่านได้บนทุกภาพ และภาพผลงานไม่มีแถบ browser ของเครื่องพัฒนา
- **Steps to reproduce:** เปิด `/cv` แล้วเปิด Case study แรก
- **User impact:** ภาพดูเหมือนงานที่ยังไม่เสร็จ
- **Root cause:** ยืนยันแล้ว ป้ายใช้พื้นโปร่ง และภาพถ่ายจากเครื่องพัฒนา
- **Recommended fix:** ใส่พื้นทึบให้ป้าย และครอปภาพ
- **Estimated effort:** เล็ก
- **Acceptance criteria:** ป้าย contrast อย่างน้อย 4.5:1 และไม่มี IP ในภาพ
- **Confidence:** สูง

### [P3] FE-021 — ไฟล์ภาพที่ไม่ได้ใช้ถูกเปิดสาธารณะ

- **Category:** Assets, Maintenance
- **Location / Viewport:** `/assets/google-maps-tips-01.png` ถึง `07.png`, ไม่เกี่ยวกับขนาดจอ
- **File:** `public/assets/`
- **Evidence:** ไม่พบชื่อไฟล์ทั้ง 7 ใน `src` และเปิดได้จากเว็บจริง รวมประมาณ 2 MB
- **Observed behavior:** ใครมี URL ก็เปิดได้ แต่ไม่มีหน้าไหนโหลด
- **Expected behavior:** `public/` มีเฉพาะไฟล์ที่ใช้
- **Steps to reproduce:** ค้นหา `google-maps-tips` ใน `src`
- **User impact:** ไม่มีผลต่อความเร็วของหน้า
- **Root cause:** Not verified อาจตั้งใจเก็บไว้ใช้ที่อื่น เช่น โพสต์ Facebook
- **Recommended fix:** ถามเจ้าของก่อน ถ้าไม่ใช้ให้ย้ายออกจาก `public/`
- **Estimated effort:** เล็ก
- **Acceptance criteria:** ทุกไฟล์ใน `public/assets` มีที่ใช้หรือมีบันทึกเหตุผล
- **Confidence:** สูงว่าไม่มีการอ้างอิงใน `src`

## 14. Visual Design Review

**หน้าขาย**

- Hero บอกครบว่าทำอะไร ให้ใคร และต้องกดอะไรต่อ ภาพผลงานจริงช่วยเรื่องความน่าเชื่อถือ
- ปุ่ม LINE สีเขียวเด่นที่สุดในทุกหน้า สีน้ำเงินอมเขียวและสีส้มใช้สม่ำเสมอ
- ส่วนผลงานใช้การ์ดหลายขนาด จึงไม่ซ้ำกับส่วนราคาและขั้นตอน
- ระยะห่างระหว่าง section สม่ำเสมอ ไม่พบส่วนที่ดูไม่เสร็จ ยกเว้นการ์ดแพ็กเกจดูแล (FE-010)

**`/cv`**

- บุคลิกชัดและต่างจากหน้าขายโดยตั้งใจ การ์ด terminal ช่วยให้ Hero ฝั่งขวาไม่ว่างแล้ว
- ข้อความรองเล็กและจางเกินไป ทำให้ลำดับการอ่านขาดช่วง (FE-007, FE-009)

**ความเห็นส่วนตัวของผู้ตรวจ ไม่ใช่ข้อบกพร่อง**

- ปุ่มและป้ายทรงแคปซูลมีเยอะในหน้าขาย ถ้าลดทรงนี้ในป้ายที่กดไม่ได้ จะแยก "ข้อมูล" กับ "ปุ่ม" ได้ง่ายขึ้น

## 15. UX Review

- **นำทาง:** เมนู 4 รายการพอดีกับเนื้อหา มีตัวบอกหน้าปัจจุบัน ปุ่ม Back คืนตำแหน่งเดิม และลิงก์ไปหัวข้อใน `/services` ไม่ถูก header บัง
- **เส้นทางหลัก:** ไปหน้าเพิ่มเพื่อน LINE ได้ในคลิกเดียวจากทุกหน้าขาย จุดที่ไม่สม่ำเสมอคือ LINE ID ที่กดไม่ได้ (FE-005)
- **ราคา:** ราคาเริ่มต้นชัดและมีเงื่อนไขกำกับ แพ็กเกจดูแลยังไม่ชัด (FE-010)
- **สถานะของฟอร์ม:** มีสถานะกำลังส่ง สำเร็จ และผิดพลาด ขาด timeout และทางไปต่อ (FE-002)
- **สมมติฐานที่ต้องทดสอบ:** ข้อความเริ่มต้นใน LINE อาจช่วยให้คนทักมากขึ้น แต่บัญชี LINE ส่วนตัวทำไม่ได้ และเป็นทางเลือกที่เจ้าของตัดสินใจแล้ว

## 16. Accessibility Review

| การตรวจ | หน้าขาย | `/cv` |
|---|---|---|
| axe (WCAG) | 0 ข้อ | contrast 16 จุด, `list` 2, `listitem` 5 |
| เห็นกรอบ focus ทุกจุด | ผ่าน (`/`, `/pricing`, `/contact`) | ผ่าน |
| Dialog | ผ่านครบ | ไม่ผ่าน (FE-003) |
| เมนูมือถือ | ไม่ปิดด้วย Escape | focus หลุด |
| Reduced motion | ผ่าน | ผ่าน ฉาก 3D ไม่ทำงาน |
| ตัวอักษร 200% ที่ 1280 | ไม่ล้น | ไม่ล้น |
| ตัวอักษร 200% ที่ 390 | ล้น 80px | ล้น 207px |
| Text spacing | ไม่ล้น | Not verified |
| Forced colors | อ่านได้ครบ แต่ปุ่ม LINE ไม่มีขอบ จึงดูเหมือนลิงก์ ([ภาพ](frontend-audit/screenshots/mode-forced-colors-home.webp)) | Not verified |
| Skip link | ไม่มี | ไม่มี |

เครื่องมืออัตโนมัติจับปัญหาได้เพียงบางส่วน และยังไม่ได้ทดสอบกับ screen reader **รายงานนี้จึงไม่ยืนยันว่าเว็บผ่าน WCAG 2.2 AA**

## 17. Performance Measurements

**เป็นค่าจากห้องทดลอง ไม่ใช่ข้อมูลผู้ใช้จริง และไม่ใช่คะแนน Lighthouse** ค่ากลางจาก 3 รอบ จำลองมือถือช้าตามข้อ 4

| หน้า | FCP (ms) | LCP (ms) | TBT (ms) | CLS | JS (KB) |
|---|---|---|---|---|---|
| `/` | 1,296 | 1,412 | 79 | 0 | 169 |
| `/services` | 1,300 | 1,300 | 101 | 0 | 221 |
| `/work` | 1,276 | 1,276 | 81 | 0 | 221 |
| `/work/dental-clinic-website` | 1,236 | 1,236 | 81 | 0 | 221 |
| `/pricing` | 1,192 | 1,192 | 66 | 0 | 169 |
| `/contact` | 1,120 | 1,120 | 303 | 0 | 171 |
| `/cv` | 1,396 | **4,392** | 332 | 0 | 287 |

- **Desktop ไม่จำลองความช้า (1 รอบ):** LCP ของหน้าขาย 80 ถึง 180 ms ส่วน `/cv` 1,072 ms และโหลด JavaScript 612 KB
- **ฉาก 3D:** 61 fps ที่ 1440×900 บน Iris Xe
- **หน่วยความจำ:** เปิดปิด dialog 12 รอบ heap ขยับจาก 8.6 เป็น 10.2 MB ไม่พอที่จะสรุปว่ารั่ว
- **TTFB ของเว็บจริง:** 0.13 ถึง 0.53 วินาที จากเครื่องที่ตรวจ
- **INP:** Not verified เพราะไม่มีข้อมูลผู้ใช้จริง
- **Lighthouse ครั้งก่อน (2026-10-01, มือถือ):** Performance 91 ถึง 95 และอีก 3 หมวดได้ 100 จาก [docs/lighthouse.md](docs/lighthouse.md) การตรวจครั้งนี้ไม่ได้วัดซ้ำ และตั้งค่าเน็ตต่างกัน จึงเทียบตัวเลขกันตรงๆ ไม่ได้

## 18. Engineering Review

| การตรวจ | ผล |
|---|---|
| TypeScript | ผ่าน |
| ESLint | 0 error, 1 warning (ไฟล์ใน `.capture/` ที่ไม่ได้อยู่ใน git) |
| Vitest | ผ่าน 45 test ใน 11 ไฟล์ |
| Production build | ผ่าน |
| Playwright e2e | ไม่ได้รันรอบนี้ มีอยู่ใน CI |
| Console error ในหน้าขาย | ไม่พบ ยกเว้น 404 ที่ตั้งใจทดสอบ |

**จุดแข็ง**

- ข้อมูลแยกจากหน้าตาชัดเจน และมี test กำกับข้อมูลธุรกิจ
- หน้าขายส่งเนื้อหาครบมาใน HTML อ่านได้แม้ปิด JavaScript
- token สีและฟอนต์อยู่ที่เดียว ทำให้แก้ contrast ได้จากค่าเดียว
- ฟอร์มมี honeypot และ rate limit พร้อมหมายเหตุบอกข้อจำกัด

**ความเสี่ยงที่ควรจัดการ**

- dependency ที่มีช่องโหว่ (FE-001)
- โค้ด dialog มีสองแบบ และแบบใน CV ขาดเรื่อง focus (FE-003)
- ราคาและเงื่อนไขซ้ำสองที่ (FE-018)

ไม่แนะนำให้เขียนใหม่หรือเพิ่ม design system ขนาดของโปรเจกต์ยังไม่จำเป็น

**SEO:** ทุกหน้าขายมี h1 เดียว มี sitemap 10 URL ภาพ OG ใช้งานได้ `/cv` ส่ง noindex และ URL ที่ไม่มีจริงตอบ 404

## 19. Edge Case Results

| กรณี | ผล |
|---|---|
| กดส่งฟอร์มเร็ว 3 ครั้ง (เมาส์) | ส่ง 1 request |
| API ตอบ 502 หรือ HTML 500 | ข้อความยังอยู่ มีคำเตือน ไม่มีลิงก์ LINE |
| Offline | ข้อความยังอยู่ แสดง "เชื่อมต่อไม่ได้" |
| API ไม่ตอบ | ค้าง (FE-002) |
| API ยังไม่ตั้งค่า | ฟอร์มหาย (FE-002) |
| เปิด URL ตรงและ Back/Forward | ผ่าน |
| หมุนจอแนวนอน 844×390 | ไม่ล้น |
| ปิด JavaScript | หน้าขายผ่าน, `/cv` ไม่ผ่าน (FE-004) |
| Reduced motion | ผ่าน |
| ตัวอักษรใหญ่ | ไม่ผ่านบนมือถือ (FE-011) |
| ข้อความยาวผิดปกติในฟอร์ม | API จำกัดความยาว (อ่านจาก source) |
| ภาพหาย, หลายแท็บ | Not verified |
| Dark mode, login, ชำระเงิน | ไม่มีในแอปนี้ |

## 20. Screenshot Evidence

- **ทุกหน้า 13 ขนาด:** `frontend-audit/screenshots/viewport/`
- **เต็มหน้าที่ 390, 768, 1440:** `frontend-audit/screenshots/full/` ภาพหน้าแรกถ่ายโดยปิด `content-visibility` ไม่เช่นนั้นการถ่ายเต็มหน้าจะมีแถบว่างที่ผู้ใช้จริงไม่เห็น

| ภาพ | แสดงอะไร |
|---|---|
| [state-form-unconfigured](frontend-audit/screenshots/state-form-unconfigured.webp) | ฟอร์มหายหลังส่ง ถ่ายจากคำตอบจำลองที่เหมือน API จริง |
| [state-form-error](frontend-audit/screenshots/state-form-error.webp) | ข้อความเตือนของฟอร์ม |
| [state-cv-modal-focus-behind](frontend-audit/screenshots/state-cv-modal-focus-behind.webp) | Dialog ของ CV |
| [state-cv-menu](frontend-audit/screenshots/state-cv-menu.webp) | เมนูมือถือของ CV |
| [state-case-lightbox](frontend-audit/screenshots/state-case-lightbox.webp) | Lightbox ที่ทำงานถูกต้อง |
| [mode-nojs-cv](frontend-audit/screenshots/mode-nojs-cv.webp), [mode-nojs-home](frontend-audit/screenshots/mode-nojs-home.webp) | ปิด JavaScript |
| [mode-text200-home](frontend-audit/screenshots/mode-text200-home.webp) | ตัวอักษร 200% ที่ 1280 |
| [mode-forced-colors-home](frontend-audit/screenshots/mode-forced-colors-home.webp) | โหมด forced colors |
| [mode-cv-reduced-motion](frontend-audit/screenshots/mode-cv-reduced-motion.webp) | ลดการเคลื่อนไหว |

## 21. Recommended Improvements

1. **ปิดช่องโหว่ก่อน** เพราะความเสี่ยงสูงและแก้ไม่ยาก (FE-001)
2. **ทำให้ทุกทางที่ลูกค้าติดต่อเข้ามาใช้ได้จริง** (FE-002, FE-005, FE-008)
3. **ยก `/cv` ให้เท่าหน้าขาย** โดยใช้วิธีที่หน้าขายทำได้ดีอยู่แล้ว ทั้ง dialog, animation และขนาดปุ่ม (FE-003, FE-004, FE-007, FE-009)
4. **ทำข้อมูลขายให้ครบและตรง** (FE-010, FE-012, FE-018)

## 22. Quick Wins

แก้น้อย ได้ผลชัด:

- ทำ LINE ID ให้กดได้ 2 จุด (FE-005)
- ลบลิงก์เดโมที่เสีย (FE-006)
- ปรับ token สีจางของ CV 1 ค่า (FE-007)
- แก้ข้อความ "Google ให้คะแนน SEO" 2 จุด (FE-012)
- ใส่ timeout ให้ฟอร์ม (FE-002)
- เพิ่ม security headers 3 ตัว (FE-017)

## 23. Prioritized Remediation Roadmap

**Immediate fixes**

1. อัปเกรด Next.js เป็น 16.4.5 ขึ้นไป แล้วทดสอบ dev server ซ้ำ (FE-001, FE-013)
2. เจ้าของตรวจว่าฟอร์มบนเว็บจริงส่งถึงตัวเองหรือไม่ (ข้อ 10)
3. แก้ฟอร์มไม่ให้ทิ้งข้อความ และใส่ timeout (FE-002)
4. LINE ID กดได้, เอาลิงก์เสียออก, แก้ข้อความ SEO (FE-005, FE-006, FE-012)

**Short-term improvements**

1. Focus ของ dialog และเมนูใน CV (FE-003)
2. ให้ Hero ของ CV แสดงทันที (FE-004)
3. Contrast, ขนาดตัวอักษร และพื้นที่กดใน CV (FE-007, FE-009)
4. รายละเอียดแพ็กเกจดูแล (FE-010) ต้องรอข้อมูลจากเจ้าของ
5. ข้อผิดพลาดของฟอร์มและตัวอักษร 200% (FE-008, FE-011)

**Long-term improvements**

1. รวมราคาและเงื่อนไขเป็นแหล่งเดียว (FE-018)
2. Security headers, 404, `og:url`, skip link, ARIA (FE-014 ถึง FE-017)
3. เก็บงานภาพและตัวหนังสือ (FE-019 ถึง FE-021)
4. เพิ่ม axe และการทดสอบคีย์บอร์ดของ `/cv` เข้า CI
5. ทดสอบ Safari บน iPhone จริง และเก็บ Core Web Vitals จากผู้ใช้จริง

**Optional creative enhancements (ไม่ใช่ข้อบกพร่อง)**

- เพิ่มปุ่ม LINE ในเมนูมือถือ
- ใส่ภาพก่อนและหลังทำเว็บในหน้าเคส เมื่อได้รับอนุญาตจากลูกค้า

## 24. Untested Areas and Limitations

- **Browser:** ใช้ Chrome อย่างเดียว ไม่ได้ทดสอบ Firefox, Safari และมือถือจริง
- **Screen reader:** ไม่ได้ทดสอบ
- **Zoom 200%:** ทดสอบด้วยการขยายตัวอักษรและจอแคบ ไม่ใช่การ zoom ของ browser
- **Performance:** ไม่มี Lighthouse รอบใหม่ ไม่มี INP และ field data ค่า desktop วัดแค่รอบเดียว
- **ฟอร์มบนเว็บจริง:** ไม่ได้ส่ง เพราะจะเป็นการส่งข้อความจริง
- **Playwright:** ไม่ได้รันตามข้อตกลงของโปรเจกต์ ใช้ Chrome DevTools Protocol แทน
- **เว็บจริงกับโค้ดที่ตรวจ:** ตอนตรวจ `/cv` บนเว็บจริงยังไม่มีการแก้ล่าสุดของ `de9b989` ผลของ `/cv` จึงเป็นของโค้ดในเครื่อง
- **สิทธิ์ใช้ภาพ:** `docs/launch-checklist.md` ยังมีเรื่องที่ไม่ติ๊ก คือการขออนุญาตใช้ภาพเคสตรวจบ้าน (เป็นภาพห้องในบ้านลูกค้าจริง) และข้อมูลที่ติด `// CONFIRM` แต่หน้าเหล่านั้นเผยแพร่แล้ว เจ้าของต้องยืนยันเอง

## 25. Production Readiness Verdict

**หน้าขาย: พร้อมใช้งาน แบบมีเงื่อนไข** ไม่พบสิ่งที่ปิดกั้นเส้นทางหลักไปยัง LINE เงื่อนไขก่อนโปรโมตคือ:

1. อัปเกรด Next.js (FE-001)
2. ยืนยันว่าฟอร์มส่งถึงเจ้าของ และแก้ FE-002
3. ยืนยันสิทธิ์ใช้ภาพเคสตรวจบ้าน

**`/cv`: ใช้ได้ แต่ยังไม่ถึงมาตรฐานเดียวกับหน้าขาย** ควรแก้ FE-003, FE-004 และ FE-006 ก่อนใช้สมัครงาน

ผลนี้ใช้กับ Chrome เท่านั้น จนกว่าจะได้ทดสอบ Safari บน iPhone
