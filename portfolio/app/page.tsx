import Image from "next/image";
import Link from "next/link";
import Approach from "@/components/Approach";
import LogoMark3D from "@/components/LogoMark3D";
import Reveal from "@/components/Reveal";
import Roll from "@/components/Roll";
import Scene3D from "@/components/Scene3D";
import WorkGrid from "@/components/WorkGrid";
import { projects } from "@/lib/projects";
import { process, site } from "@/lib/site";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Home() {
  const [featured] = projects;

  return (
    <>
      {/* Hero: the 3D studio fills the first screen; the intro sits over it, bottom-left. */}
      <section className="stage">
        <Scene3D hero />
        <div className="stage__overlay wrap">
          <div className="stage__text">
            <h1 className="title">
              <span>Pixvora</span>
              <em>Studio.</em>
            </h1>
            <p className="lead" style={{ color: "var(--fg)" }}>
              Independent web design and development studio. I design and build fast, carefully made websites and web apps for
              brands, creators and small teams.
            </p>
            <div className="stage__actions">
              <Link href="/contact" className="btn"><Roll>Start a project</Roll></Link>
              <Link href="/work" className="btn btn--ghost"><Roll>See the work</Roll></Link>
            </div>
            <div className="meta-row label">
              <span><span className="dot" aria-hidden />{site.availability}</span>
              <span>{site.location}</span>
            </div>
          </div>
          <div className="stage__aside label hide-sm">
            <span>In the studio, building this site</span>
            <span>Move your cursor to look around</span>
          </div>
        </div>
      </section>

      {/* How a project runs, one statement per step */}
      <section className="statements wrap" aria-label="How a project runs">
        <div className="statements__stage">
          <LogoMark3D />
        </div>
        <div className="statements__list">
        {process.map((s, i) => (
          <Reveal key={s.title} className="statement">
            <span className="num">{pad(i + 1)}</span>
            <h2 className="title">
              <span>{s.a}</span>
              <em>{s.b}</em>
            </h2>
            <p>{s.text}</p>
          </Reveal>
        ))}
        </div>
      </section>

      <section className="wrap section" id="work">
        <div className="head">
          <div>
            <span className="marker label">01 / Selected work</span>
            <h2 className="title">
              <span>Selected</span>
              <em>work</em>
            </h2>
          </div>
          <div className="head__side">
            <span className="label dim">Selected projects / {pad(1)} to {pad(projects.length)}</span>
            <Link href="/work" className="btn"><Roll>View all work ↗</Roll></Link>
          </div>
        </div>
        <WorkGrid projects={projects} />
      </section>

      <section className="band section">
        <div className="wrap split">
          <div>
            <span className="marker label">02 / Behind the studio</span>
            <h2 className="title">
              <span>Design and code,</span>
              <em>one person.</em>
            </h2>
          </div>
          <div>
            <p className="lead">
              {site.name} is a one-person studio. I design the site and I write the code, so nothing gets lost in a hand-off: the
              pages you approve are the pages that ship, down to the spacing and the hover states.
            </p>
            <Link href="/about" className="btn"><Roll>More about me ↗</Roll></Link>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="head">
          <div>
            <span className="marker label">03 / What I do</span>
            <h2 className="title">
              <span>What I do.</span>
              <em>How I work.</em>
            </h2>
          </div>
          <p className="lead" style={{ maxWidth: "26em" }}>
            I design interfaces and build them. Depending on the project, that can be the whole site, a design system, or the front
            end of an app.
          </p>
        </div>
        <div className="approach">
          {featured && (
            <Link href={`/work/${featured.slug}`} className="approach__media work">
              <div className="work__media">
                <Image src={featured.gallery[0]?.src ?? featured.cover.src} alt={featured.gallery[0]?.alt ?? featured.cover.alt} fill sizes="(max-width: 900px) 100vw, 40vw" />
              </div>
              <div className="work__meta">
                <h3 className="work__title">{featured.title}<span className="ne" aria-hidden="true">↗</span></h3>
                <span className="label dim">{featured.year}</span>
              </div>
            </Link>
          )}
          <div className="approach__list">
            <Approach />
            <Link href="/about" className="btn"><Roll>Read about my process ↗</Roll></Link>
          </div>
        </div>
      </section>
    </>
  );
}
