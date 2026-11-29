"use client";

import Link from "next/link";
import { useLanguage } from "@/components/language-provider";

const linkClass =
  "rounded-full px-2 py-2 text-[13px] text-foreground/80 transition-colors hover:text-foreground sm:px-2.5 sm:text-[14px]";

export function NavLinks() {
  const { t } = useLanguage();
  const links = [
    { href: "/fitting-lab#product", label: t.navProduct },
    { href: "/fitting-lab#targets", label: t.navTargets },
    { href: "/fitting-lab#work", label: t.navWork },
    { href: "/fitting-lab#contact", label: t.navContact },
  ];

  return (
    <>
      {links.map((link) => (
        <Link key={link.href} href={link.href} className={linkClass}>
          {link.label}
        </Link>
      ))}
    </>
  );
}
