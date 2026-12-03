import type { Metadata } from "next";
import ContactForm from "./ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="wrap">
      <header className="page-head">
        <span className="marker label">Contact</span>
        <h1 className="title">
          <span>Have something</span>
          <em>in mind?</em>
        </h1>
        <p className="lead">Tell me about your project. A few lines about what you need is plenty to start.</p>
      </header>

      <div className="grid" style={{ paddingBottom: "var(--section)", rowGap: 56 }}>
        <aside className="col-label" style={{ display: "grid", gap: 28, alignContent: "start" }}>
          <div>
            <p className="label dim">Email</p>
            <a href={`mailto:${site.email}`} className="link link--quiet">{site.email}</a>
          </div>
          <div>
            <p className="label dim">Status</p>
            <p><span className="dot" aria-hidden />{site.availability}</p>
          </div>
          <div>
            <p className="label dim">Elsewhere</p>
            {site.socials.map((s) => (
              <p key={s.label}><a href={s.href} className="link link--quiet" target="_blank" rel="noopener noreferrer">{s.label} ↗</a></p>
            ))}
          </div>
        </aside>
        <div className="col-main">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
