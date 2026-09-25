"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { business } from "@/data/business";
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

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" className="font-display text-lg font-bold" onClick={() => setOpen(false)}>
          {business.brand}
        </Link>
        <nav aria-label="เมนูหลัก" className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-ink-dim hover:text-accent">
              {link.label}
            </Link>
          ))}
          <LineButton location="header" />
        </nav>
        <button
          type="button"
          className="grid size-11 place-items-center rounded-md border border-line md:hidden"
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
              <Link key={link.href} href={link.href} className="py-3 text-lg" onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
