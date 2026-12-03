import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, ShieldCheck, Sparkles, Search, UploadCloud, Layers } from "lucide-react";
import SearchBar from "@/components/SearchBar";
import { PhotoGrid } from "@/components/PhotoCard";
import Reveal from "@/components/Reveal";
import { CATEGORIES, getPhoto, photos, src } from "@/lib/photos";

const HERO_IDS = ["fjord-view", "morning-coffee", "canoe-trip", "pug-in-a-blanket", "waterfall"];
const CATEGORY_COVER: Record<string, string> = {
  Nature: "mountain-ridge",
  Workspace: "desk-essentials",
  Animals: "lioness",
  Food: "fresh-strawberries",
  People: "golden-hour",
};
const TRENDING = ["mountains", "coffee", "wildlife", "portrait", "desk"];

const FEATURES = [
  { icon: Download, title: "Free to download", text: "Every photo is free in full resolution. No sign-up wall between you and the file." },
  { icon: ShieldCheck, title: "Clear licensing", text: "Use images in personal and commercial projects. One simple license, written in plain language." },
  { icon: Sparkles, title: "Curated quality", text: "Each upload is reviewed by our editors, so you search less and find better shots." },
  { icon: Search, title: "Fast search", text: "Search by subject, mood or colour and filter by orientation to fit your layout." },
  { icon: Layers, title: "Collections", text: "Save photos into collections to keep moodboards and projects organised." },
  { icon: UploadCloud, title: "Built for creators", text: "Upload your work, get credited on every download and grow your audience." },
];

export default function Home() {
  const hero = HERO_IDS.map((id) => getPhoto(id)!);

  return (
    <>
      {/* 1. Hero: value prop + primary action (search) */}
      <section className="hero">
        <div className="container">
          <div className="hero__inner">
            <span className="eyebrow">Free stock photography</span>
            <h1>
              Beautiful photos, <span>free for every project.</span>
            </h1>
            <p className="lead">
              Pixvora is a curated library of high-resolution images from talented photographers around the world.
            </p>
            <SearchBar size="lg" />
            <div className="trending">
              <span>Trending:</span>
              {TRENDING.map((t) => (
                <Link key={t} href={`/explore?q=${t}`} className="chip">{t}</Link>
              ))}
            </div>
          </div>
          <div className="hero-strip">
            {hero.map((p, i) => (
              <Link key={p.id} href={`/photos/${p.id}`} aria-label={`${p.title} by ${p.author}`}>
                <Image src={src(p, 0.5)} alt="" width={600} height={800} sizes="(max-width: 860px) 33vw, 20vw" priority={i < 3} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Categories */}
      <section className="section--tight">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="eyebrow">Browse</span>
                <h2>Popular categories</h2>
              </div>
              <Link href="/explore" className="btn btn--ghost">All photos <ArrowRight size={18} aria-hidden /></Link>
            </div>
            <div className="cat-grid">
              {CATEGORIES.map((c) => {
                const p = getPhoto(CATEGORY_COVER[c])!;
                return (
                  <Link key={c} href={`/explore?category=${c}`} className="cat-card">
                    <Image src={src(p, 0.5)} alt="" width={500} height={660} sizes="(max-width: 560px) 50vw, (max-width: 960px) 33vw, 20vw" />
                    <span className="cat-card__label">
                      {c} <ArrowRight size={18} aria-hidden />
                    </span>
                  </Link>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Featured photos */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Editor&apos;s picks</span>
              <h2>Featured this week</h2>
            </div>
            <Link href="/explore" className="btn btn--ghost">Explore more <ArrowRight size={18} aria-hidden /></Link>
          </div>
          <PhotoGrid photos={photos.slice(0, 12)} />
        </div>
      </section>

      {/* 4. Feature grid */}
      <section className="section section--muted">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="eyebrow">Why Pixvora</span>
                <h2>Everything you need to find the right image</h2>
              </div>
            </div>
            <div className="features">
              {FEATURES.map(({ icon: Icon, title, text }) => (
                <div key={title} className="feature">
                  <span className="feature__icon"><Icon size={22} aria-hidden /></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. How it works */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="eyebrow">How it works</span>
                <h2>From search to download in seconds</h2>
              </div>
            </div>
            <div className="steps">
              <div className="step"><h3>Search</h3><p>Type a subject or pick a category. Filter by orientation to match your layout.</p></div>
              <div className="step"><h3>Preview</h3><p>Open any photo to see it large, check its details and find similar shots.</p></div>
              <div className="step"><h3>Download</h3><p>Grab the full-resolution file and use it. Crediting the photographer is appreciated.</p></div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. CTA */}
      <section className="section--tight" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className="cta-band">
              <div>
                <h2>Share your photos with the world</h2>
                <p>Join Pixvora as a contributor and get credited every time someone downloads your work.</p>
              </div>
              <div className="cta-band__actions">
                <Link href="/contact" className="btn btn--accent btn--lg">Become a contributor</Link>
                <Link href="/pricing" className="btn btn--ghost btn--lg">See plans</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
