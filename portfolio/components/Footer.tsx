"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import { ArrowNE } from "./Icons";
import Roll from "./Roll";

export default function Footer() {
  const onContact = usePathname() === "/contact";
  return (
    <footer className={`footer ${onContact ? "footer--plain" : ""}`}>
      <div className="wrap">
        {!onContact && (
          <div className="cta">
            <div className="cta__body">
              <h2 className="title">
                <span>Have something</span>
                <em>in mind?</em>
              </h2>
              <p className="lead">Tell me about your project and what you need help with.</p>
              <a href={`mailto:${site.email}`} className="link cta__mail">{site.email}</a>
            </div>
            <Link href="/contact" className="cta__arrow" aria-label="Start a project">
              <ArrowNE />
            </Link>
          </div>
        )}
        <span className="wordmark" aria-hidden="true">pixvora<span className="wordmark__dot" /></span>
        <div className="footer__bar">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <nav aria-label="Social">
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                <Roll>{`${s.label} ↗`}</Roll>
              </a>
            ))}
          </nav>
          <span>{site.location}</span>
        </div>
      </div>
    </footer>
  );
}
