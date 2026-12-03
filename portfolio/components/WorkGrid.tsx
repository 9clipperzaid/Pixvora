import Image from "next/image";
import Link from "next/link";
import { upcoming as allUpcoming, type Project, type Upcoming } from "@/lib/projects";

/**
 * Staggered two-column grid of project cards; the first card runs wide.
 * In-progress work follows as cards without screenshots.
 */
export default function WorkGrid({ projects, upcoming = allUpcoming }: { projects: Project[]; upcoming?: Upcoming[] }) {
  return (
    <ul className="works">
      {projects.map((p, i) => (
        <li key={p.slug}>
          <Link href={`/work/${p.slug}`} className="work">
            <div className="work__media">
              <Image src={p.cover.src} alt={p.cover.alt} fill priority={i === 0} sizes={i === 0 ? "(max-width: 760px) 100vw, 80vw" : "(max-width: 760px) 100vw, 45vw"} />
              <div className="tags" aria-hidden="true">
                {p.tags.map((t) => <span key={t}>{t}</span>)}
              </div>
              <span className="work__view" aria-hidden="true">View case study ↗</span>
            </div>
            <div className="work__meta">
              <div>
                <h3 className="work__title">{p.title}<span className="ne" aria-hidden="true">↗</span></h3>
                <p className="work__type">{p.type}</p>
              </div>
              <span className="label dim">{p.year}</span>
            </div>
          </Link>
        </li>
      ))}
      {upcoming.map((u) => (
        <li key={u.title}>
          <div className="work work--soon">
            <div className="work__media">
              <div className="soon">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/mark-dark.svg" alt="" width={84} height={84} className="soon__mark" />
                <p className="soon__title">{u.title}</p>
                <p className="label"><span className="dot" aria-hidden />{u.status}</p>
              </div>
              <div className="tags" aria-hidden="true"><span>In progress</span></div>
            </div>
            <div className="work__meta">
              <div>
                <h3 className="work__title">{u.title}</h3>
                <p className="work__type">{u.type}</p>
              </div>
              {u.url && <span className="label dim">{u.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</span>}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
