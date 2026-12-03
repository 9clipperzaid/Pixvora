import type { Metadata } from "next";
import { process, services, site } from "@/lib/site";

export const metadata: Metadata = { title: "About" };

const TOOLS = ["Figma", "Next.js", "React", "TypeScript", "Three.js", "Astro", "Shopify", "Sanity", "Vercel"];
const pad = (n: number) => String(n + 1).padStart(2, "0");

export default function AboutPage() {
  return (
    <div className="wrap">
      <header className="page-head">
        <span className="marker label">About</span>
        <h1 className="title">
          <span>Design and code,</span>
          <em>one person.</em>
        </h1>
        <p className="lead">
          I design and build websites as one job, not two. No hand-off between a designer and a developer means the site you approve
          is the site that ships.
        </p>
      </header>

      <section className="grid" style={{ paddingBottom: "var(--section)" }}>
        <h2 className="col-label label dim">The studio</h2>
        <div className="col-text prose">
          <p>
            {site.name} works with brands, creators and small teams who want a website that feels considered: quiet, image-led and
            quick to load. Every project starts with a small design system (colour, type, spacing and components), so the site stays
            consistent as it grows and is easy for your team to extend.
          </p>
          <p>
            I care about the details people notice without knowing why: pages that load instantly, text that is easy to read, forms
            that explain what went wrong, and layouts that work as well on a phone as on a wide screen.
          </p>
        </div>
      </section>

      <section className="section rule grid">
        <h2 className="col-label label dim">01 / Services</h2>
        <ul className="col-main list">
          {services.map((s, i) => (
            <li key={s.title}>
              <h3><span className="n">{pad(i)}</span>{s.a} <em>{s.b}</em></h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section rule grid">
        <h2 className="col-label label dim">02 / Process</h2>
        <ol className="col-main list">
          {process.map((s, i) => (
            <li key={s.title}>
              <h3><span className="n">{pad(i)}</span>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section rule grid">
        <h2 className="col-label label dim">03 / Tools</h2>
        <p className="col-main big">{TOOLS.join(", ")}.</p>
      </section>
    </div>
  );
}
