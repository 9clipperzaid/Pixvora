"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";
import { Mark } from "./Icons";
import Roll from "./Roll";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className="header" data-scrolled={scrolled}>
      <div className="header__inner">
        <Link href="/" className="logo" aria-label={`${site.name}, home`}>
          <Mark />
          <span>{site.name}</span>
        </Link>
        <nav className="nav" aria-label="Main">
          {nav.map((l) => (
            <Link key={l.href} href={l.href} aria-current={pathname === l.href || pathname.startsWith(l.href + "/") ? "page" : undefined}>
              <Roll>{l.label}</Roll>
            </Link>
          ))}
        </nav>
        <Link href="/contact" className="btn">
          <Roll>Start a project</Roll>
        </Link>
      </div>
    </header>
  );
}
