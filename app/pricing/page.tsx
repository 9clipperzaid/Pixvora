import type { Metadata } from "next";
import Link from "next/link";
import { Check, Plus } from "lucide-react";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = { title: "Pricing" };

// Placeholder plans and prices: replace with your real offer.
const PLANS = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    blurb: "For personal projects and trying things out.",
    features: ["Unlimited standard downloads", "Full-resolution files", "Personal & commercial use", "Save up to 3 collections"],
    cta: "Start exploring",
    href: "/explore",
    featured: false,
  },
  {
    name: "Pro",
    price: "$12",
    period: "per month",
    blurb: "For freelancers and creators who publish often.",
    features: ["Everything in Free", "Premium collection access", "Unlimited collections", "Ad-free browsing", "Priority support"],
    cta: "Get Pro",
    href: "/contact",
    featured: true,
  },
  {
    name: "Team",
    price: "$39",
    period: "per month",
    blurb: "For studios and marketing teams working together.",
    features: ["Everything in Pro", "Up to 10 seats", "Shared team collections", "Extended license options", "Invoice billing"],
    cta: "Contact sales",
    href: "/contact",
    featured: false,
  },
];

const FAQ = [
  { q: "Can I use free photos commercially?", a: "Yes. Every photo can be used in personal and commercial projects, including websites, ads and products. You can't sell unaltered copies of the photos themselves." },
  { q: "Do I need to credit the photographer?", a: "It isn't required, but it's always appreciated. A short credit like “Photo by Name on Pixvora” helps creators grow." },
  { q: "What do I get with Pro?", a: "Pro unlocks the premium collection, unlimited collections, an ad-free experience and priority support." },
  { q: "Can I cancel anytime?", a: "Yes. Paid plans are billed monthly and you can cancel at any time. You keep access until the end of the billing period." },
];

export default function PricingPage() {
  return (
    <>
      <div className="container">
        <header className="page-head page-head--center">
          <span className="eyebrow">Pricing</span>
          <h1>Simple plans for every creator</h1>
          <p className="lead">Start free. Upgrade when you need premium photos and team features.</p>
        </header>
        <div className="plans" style={{ paddingBottom: "var(--space-3xl)" }}>
          {PLANS.map((p) => (
            <div key={p.name} className={`plan ${p.featured ? "plan--featured" : ""}`}>
              {p.featured && <span className="plan__tag">Most popular</span>}
              <div style={{ display: "grid", gap: 6 }}>
                <h2 style={{ fontSize: "1.25rem" }}>{p.name}</h2>
                <p className="muted">{p.blurb}</p>
              </div>
              <div className="plan__price">
                <strong>{p.price}</strong>
                <span className="muted">{p.period}</span>
              </div>
              <ul className="plan__list">
                {p.features.map((f) => (
                  <li key={f}><Check size={18} aria-hidden />{f}</li>
                ))}
              </ul>
              <Link href={p.href} className={`btn btn--lg btn--block ${p.featured ? "btn--accent" : "btn--ghost"}`}>{p.cta}</Link>
            </div>
          ))}
        </div>
      </div>

      <section id="faq" className="section section--muted">
        <div className="container">
          <Reveal>
            <div className="page-head--center" style={{ display: "grid", gap: 8, marginBottom: "var(--space-xl)" }}>
              <span className="eyebrow">FAQ</span>
              <h2>Questions about licensing</h2>
            </div>
            <div className="faq">
              {FAQ.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}<Plus size={20} aria-hidden /></summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
