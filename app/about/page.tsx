import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { getPhoto, src } from "@/lib/photos";

export const metadata: Metadata = { title: "About" };

const VALUES = [
  { title: "Quality over quantity", text: "We review every upload so the library stays sharp, well-composed and genuinely useful." },
  { title: "Fair to creators", text: "Photographers are credited on every photo page and keep ownership of their work." },
  { title: "Simple licensing", text: "One clear license in plain language. No hidden fees, no confusing tiers for basic use." },
  { title: "Fast and accessible", text: "A lightweight, accessible site that works well on any device and connection." },
];

export default function AboutPage() {
  const photo = getPhoto("canoe-trip")!;
  return (
    <>
      <div className="container">
        <header className="page-head">
          <span className="eyebrow">About Pixvora</span>
          <h1>Great images should be easy to find</h1>
          <p className="lead">We&apos;re building a calm, curated home for photography: a place where creators share their best work and everyone else can use it freely.</p>
        </header>
      </div>

      <section className="section" style={{ paddingTop: "var(--space-lg)" }}>
        <div className="container split">
          <div className="split__media">
            <Image src={src(photo)} alt={`${photo.title} by ${photo.author}`} width={1200} height={1500} sizes="(max-width: 860px) 100vw, 50vw" />
          </div>
          <div className="split__body">
            <h2>Our story</h2>
            <p className="muted">
              Finding the right image used to mean scrolling past endless, generic stock. Pixvora started with a simple idea: fewer, better
              photos, organised so you can find what you need in seconds.
            </p>
            <p className="muted">
              Today we work with photographers who care about light, composition and honest moments, and we make their work available to
              designers, writers, students and businesses everywhere.
            </p>
            <div>
              <Link href="/explore" className="btn btn--primary btn--lg">Explore the library</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--muted">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="eyebrow">What we value</span>
                <h2>The principles behind Pixvora</h2>
              </div>
            </div>
            <div className="values">
              {VALUES.map((v) => (
                <div key={v.title} className="value step">
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
