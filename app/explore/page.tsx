import type { Metadata } from "next";
import ExploreClient from "./ExploreClient";
import { CATEGORIES, type Category } from "@/lib/photos";

export const metadata: Metadata = { title: "Explore photos" };

export default async function ExplorePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const { q = "", category = "" } = await searchParams;
  const initialCategory = (CATEGORIES as string[]).includes(category) ? (category as Category) : "All";

  return (
    <div className="container">
      <header className="page-head">
        <span className="eyebrow">Explore</span>
        <h1>Find the perfect photo</h1>
        <p className="lead">Browse the full library, or narrow it down by subject, category and orientation.</p>
      </header>
      {/* key resets the client state when the URL changes (e.g. footer category links) */}
      <ExploreClient key={`${q}|${initialCategory}`} initialQuery={q} initialCategory={initialCategory} />
    </div>
  );
}
