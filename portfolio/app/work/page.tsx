import type { Metadata } from "next";
import WorkGrid from "@/components/WorkGrid";
import { projects } from "@/lib/projects";

export const metadata: Metadata = { title: "Work" };

export default function WorkPage() {
  return (
    <div className="wrap">
      <header className="page-head">
        <span className="marker label">Work / {String(projects.length).padStart(2, "0")} projects</span>
        <h1 className="title">
          <span>Selected</span>
          <em>work.</em>
        </h1>
        <p className="lead">
          Websites and web apps, designed and built end to end. Each one starts with a design system and ends with fast, accessible code.
        </p>
      </header>
      <section style={{ paddingBottom: "var(--section)" }}>
        <WorkGrid projects={projects} />
      </section>
    </div>
  );
}
