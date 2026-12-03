import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Download, ShieldCheck } from "lucide-react";
import { PhotoGrid } from "@/components/PhotoCard";
import { dims, getPhoto, photos, related, src } from "@/lib/photos";

type Params = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return photos.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const photo = getPhoto((await params).id);
  return photo ? { title: `${photo.title} by ${photo.author}` } : { title: "Photo not found" };
}

export default async function PhotoPage({ params }: Params) {
  const photo = getPhoto((await params).id);
  if (!photo) notFound();

  const { width, height } = dims(photo);
  const full = dims(photo, 2);
  const initials = photo.author.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  const more = related(photo);

  return (
    <div className="container">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/explore">Explore</Link>
        <ChevronRight size={14} aria-hidden />
        <Link href={`/explore?category=${photo.category}`}>{photo.category}</Link>
        <ChevronRight size={14} aria-hidden />
        <span aria-current="page">{photo.title}</span>
      </nav>

      <div className="detail">
        <div className="detail__media">
          <Image src={src(photo)} alt={`${photo.title} by ${photo.author}`} width={width} height={height} sizes="(max-width: 860px) 100vw, 60vw" priority />
        </div>

        <aside className="detail__panel">
          <div className="panel-card">
            <h1 style={{ fontSize: "1.75rem" }}>{photo.title}</h1>
            <div className="author">
              <span className="avatar" aria-hidden>{initials}</span>
              <div>
                <div style={{ fontWeight: 600 }}>{photo.author}</div>
                <div className="muted" style={{ fontSize: "0.875rem" }}>Photographer</div>
              </div>
            </div>
            {/* Placeholder download points at Lorem Picsum; replace with your storage URL. */}
            <a className="btn btn--accent btn--lg btn--block" href={src(photo, 2)} target="_blank" rel="noopener noreferrer" download>
              <Download size={18} aria-hidden /> Free download
            </a>
            <dl className="meta-list">
              <dt>Category</dt><dd>{photo.category}</dd>
              <dt>Orientation</dt><dd style={{ textTransform: "capitalize" }}>{photo.orientation}</dd>
              <dt>Resolution</dt><dd>{full.width} × {full.height}</dd>
              <dt>Format</dt><dd>JPEG</dd>
            </dl>
          </div>

          <div className="panel-card">
            <h2 style={{ fontSize: "1rem" }}>Tags</h2>
            <div className="tags">
              {photo.tags.map((t) => (
                <Link key={t} href={`/explore?q=${encodeURIComponent(t)}`} className="chip">{t}</Link>
              ))}
            </div>
            <p className="license">
              <ShieldCheck size={18} aria-hidden />
              <span>Free to use for personal and commercial projects. Attribution is appreciated but not required.</span>
            </p>
          </div>
        </aside>
      </div>

      {more.length > 0 && (
        <section style={{ paddingBottom: "var(--space-3xl)" }}>
          <div className="section-head">
            <div>
              <span className="eyebrow">More like this</span>
              <h2>Related {photo.category.toLowerCase()} photos</h2>
            </div>
          </div>
          <PhotoGrid photos={more} />
        </section>
      )}
    </div>
  );
}
