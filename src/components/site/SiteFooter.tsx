import Link from "next/link";
import { business } from "@/data/business";
import { Container } from "./Container";

const seoLinks = [
  { href: "/services#clinic-website", label: "รับทำเว็บคลินิก โคราช" },
  { href: "/services#booking-system", label: "ระบบนัดหมายคลินิกผ่าน LINE" },
  { href: "/services#back-office", label: "รับทำระบบหลังบ้าน" },
  { href: "/pricing", label: "ราคารับทำเว็บไซต์" },
  { href: "/work/dental-clinic-website", label: "ผลงานเว็บคลินิกทันตกรรม โคราช" },
] as const;

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-panel py-12 pb-28">
      <Container className="grid gap-8 sm:grid-cols-2">
        <div>
          <p className="font-bold">{business.nameTh}</p>
          <p className="text-ink-dim">รับทำเว็บและระบบ · {business.province}</p>
          <p className="mt-3">
            โทร <a href={business.phoneHref} className="text-accent underline">{business.phoneDisplay}</a>
          </p>
          <p>LINE {business.lineId}</p>
          <p>
            อีเมล <a href={`mailto:${business.email}`} className="text-accent underline">{business.email}</a>
          </p>
        </div>
        <ul className="space-y-2">
          {seoLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="text-ink-dim hover:text-accent">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
      <Container className="mt-8 text-sm text-ink-faint">© {new Date().getFullYear()} {business.brand}</Container>
    </footer>
  );
}
