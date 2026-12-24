import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { business } from "@/data/business";
import { BrandLockup } from "./Brand";
import { Container } from "./Container";

const seoLinks = [
  { href: "/services#clinic-website", label: "รับทำเว็บคลินิก โคราช" },
  { href: "/services#booking-system", label: "ระบบนัดหมายคลินิกผ่าน LINE" },
  { href: "/services#back-office", label: "รับทำระบบหลังบ้าน" },
  { href: "/services#ai-clips", label: "รับทำคลิป AI" },
  { href: "/pricing", label: "ราคารับทำเว็บไซต์" },
  { href: "/work/dental-clinic-website", label: "ผลงานเว็บคลินิกทันตกรรม โคราช" },
] as const;

const pill =
  "inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm font-medium text-ink shadow-soft";

export function SiteFooter() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-panel pb-28 pt-14">
      <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-accent via-cta to-accent-2" />
      <div aria-hidden className="bg-dots pointer-events-none absolute inset-0 opacity-50" />
      <Container className="relative grid gap-10 md:grid-cols-[1.3fr_1fr]">
        <div>
          <Link href="/" className="inline-flex min-h-11 items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
            <BrandLockup markClassName="size-10" />
          </Link>
          <p className="mt-3 font-bold">{business.nameTh}</p>
          <p className="text-ink-dim">รับทำเว็บและระบบ · {business.province}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            <li>
              <a href={business.phoneHref} className={`${pill} transition hover:border-accent hover:text-accent`}>
                <Phone className="size-4 text-accent" aria-hidden />
                โทร {business.phoneDisplay}
              </a>
            </li>
            <li>
              <span className={pill}>
                <MessageCircle className="size-4 text-accent-3" aria-hidden />
                LINE {business.lineId}
              </span>
            </li>
            <li>
              <a href={`mailto:${business.email}`} className={`${pill} transition hover:border-accent hover:text-accent`}>
                <Mail className="size-4 text-accent" aria-hidden />
                อีเมล {business.email}
              </a>
            </li>
          </ul>
        </div>
        <ul className="grid content-start gap-1">
          {seoLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="group inline-flex min-h-11 items-center gap-1.5 text-ink-dim transition-colors hover:text-accent"
              >
                {link.label}
                <ArrowUpRight className="size-4 opacity-50 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
      <Container className="relative mt-10 border-t border-line pt-6 text-sm text-ink-faint">
        © {new Date().getFullYear()} {business.brand}
      </Container>
    </footer>
  );
}
