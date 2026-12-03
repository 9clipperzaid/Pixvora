import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container">
      <div className="page-head page-head--center" style={{ paddingBlock: "var(--space-3xl)" }}>
        <span className="eyebrow">404</span>
        <h1>We couldn&apos;t find that page</h1>
        <p className="lead">The photo or page may have moved. Try searching the library instead.</p>
        <div style={{ display: "flex", gap: 8, marginTop: 16, flexWrap: "wrap", justifyContent: "center" }}>
          <Link href="/explore" className="btn btn--primary btn--lg">Explore photos</Link>
          <Link href="/" className="btn btn--ghost btn--lg">Go home</Link>
        </div>
      </div>
    </div>
  );
}
