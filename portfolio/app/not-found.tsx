import Link from "next/link";
import Roll from "@/components/Roll";

export default function NotFound() {
  return (
    <div className="wrap">
      <header className="page-head" style={{ minHeight: "70svh" }}>
        <span className="marker label">404</span>
        <h1 className="title">
          <span>This page</span>
          <em>doesn&apos;t exist.</em>
        </h1>
        <p className="lead">It may have moved, or the link may be wrong.</p>
        <p style={{ marginTop: 32 }}><Link href="/work" className="btn"><Roll>See the work</Roll></Link></p>
      </header>
    </div>
  );
}
