"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { BrandLockup } from "./Brand";
import { Container } from "./Container";
import { LineButton } from "./LineButton";

export const navLinks = [
  { href: "/services", label: "บริการ" },
  { href: "/work", label: "ผลงาน" },
  { href: "/pricing", label: "ราคา" },
  { href: "/contact", label: "ติดต่อ" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="-mx-1 flex min-h-11 items-center rounded-lg px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          onClick={() => setOpen(false)}
        >
          <BrandLockup />
        </Link>
        <nav aria-label="เมนูหลัก" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={cn(
                "group relative inline-flex min-h-11 items-center px-3 font-medium text-ink-dim transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-md",
                isActive(link.href) && "text-accent",
              )}
            >
              {link.label}
              <span
                aria-hidden
                className={cn(
                  "absolute inset-x-3 bottom-2 h-0.5 origin-left scale-x-0 rounded-full bg-linear-to-r from-accent to-cta transition-transform duration-300 group-hover:scale-x-100",
                  isActive(link.href) && "scale-x-100",
                )}
              />
            </Link>
          ))}
          <LineButton location="header" className="ml-3" />
        </nav>
        <button
          type="button"
          className="grid size-11 place-items-center rounded-xl border border-line bg-surface/80 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "ปิดเมนู" : "เปิดเมนู"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        </button>
      </Container>
      {open ? (
        <nav id="mobile-nav" aria-label="เมนูหลัก" className="border-t border-line bg-surface md:hidden">
          <Container className="flex flex-col py-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn("py-3 text-lg", isActive(link.href) && "font-semibold text-accent")}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
