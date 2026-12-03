import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, nextProject, projects, type Shot } from "@/lib/projects";
import Roll from "@/components/Roll";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.title, description: p.summary } : { title: "Project not found" };
}

function Figure({ shot, sizes }: { shot: Shot; sizes: string }) {
  return (
    <figure>
      <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes={sizes} />
      <figcaption>{shot.alt}</figcaption>
    </figure>
  );
}

export default async function CaseStudy({ params }: Params) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const next = nextProject(p.slug);
  const [first, second, third, ...rest] = p.gallery;

  return (
    <article>
      <header className="wrap page-head" style={{ paddingBottom: 0 }}>
        <span className="marker label">
          <Link href="/work" className="link link--quiet">Work</Link> / {p.year}
        </span>
        <h1 className="title">
          <span>{p.title}</span>
          <em>{p.type.toLowerCase()}.</em>
        </h1>
        <p className="lead">{p.summary}</p>
        <dl className="credits">
          <div><dt className="label">Client</dt><dd>{p.client}</dd></div>
          <div><dt className="label">Type</dt><dd>{p.type}</dd></div>
          <div><dt className="label">Role</dt><dd>{p.role.join(", ")}</dd></div>
          <div><dt className="label">Built with</dt><dd>{p.stack.join(", ")}</dd></div>
        </dl>
        <div className="cover">
          <Image src={p.cover.src} alt={p.cover.alt} width={p.cover.width} height={p.cover.height} priority sizes="100vw" />
        </div>
      </header>

      <section className="wrap section story">
        {([
          ["Brief", p.brief],
          ["Approach", p.approach],
          ["Result", p.result],
        ] as const).map(([label, text]) => (
          <div key={label} className="grid">
            <h2 className="col-label">{label}</h2>
            <div className="col-text prose"><p>{text}</p></div>
          </div>
        ))}
        {p.url && (
          <div className="grid">
            <div className="col-text">
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn"><Roll>Visit the live site ↗</Roll></a>
            </div>
          </div>
        )}
      </section>

      {first && (
        <section className="wrap gallery" aria-label="Screens" style={{ paddingBottom: "var(--section)" }}>
          <Figure shot={first} sizes="100vw" />
          {second && (
            <div className="gallery__pair">
              <Figure shot={second} sizes="(max-width: 760px) 100vw, 50vw" />
              {third && <Figure shot={third} sizes="(max-width: 760px) 100vw, 50vw" />}
            </div>
          )}
          {rest.map((s) => <Figure key={s.src} shot={s} sizes="100vw" />)}
        </section>
      )}

      {next ? (
        <Link href={`/work/${next.slug}`} className="next">
          <div className="wrap">
            <span className="marker label">Next project</span>
            <p className="title"><span>{next.title}</span><em>{next.type.toLowerCase()} ↗</em></p>
          </div>
        </Link>
      ) : (
        <Link href="/work" className="next">
          <div className="wrap">
            <span className="marker label">Back to</span>
            <p className="title"><span>All</span><em>work ↗</em></p>
          </div>
        </Link>
      )}
    </article>
  );
}
