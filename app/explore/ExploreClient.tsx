"use client";

import { useMemo, useState } from "react";
import { Search, SearchX } from "lucide-react";
import { PhotoGrid } from "@/components/PhotoCard";
import { CATEGORIES, photos, type Category, type Orientation } from "@/lib/photos";

type CategoryFilter = Category | "All";
type OrientationFilter = Orientation | "any";

const SUGGESTIONS = ["mountains", "coffee", "dog", "portrait", "laptop"];

export default function ExploreClient({ initialQuery, initialCategory }: { initialQuery: string; initialCategory: CategoryFilter }) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<CategoryFilter>(initialCategory);
  const [orientation, setOrientation] = useState<OrientationFilter>("any");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return photos.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (orientation !== "any" && p.orientation !== orientation) return false;
      if (!q) return true;
      const haystack = [p.title, p.author, p.category, ...p.tags].join(" ").toLowerCase();
      return q.split(/\s+/).every((word) => haystack.includes(word));
    });
  }, [query, category, orientation]);

  const reset = (q = "") => {
    setQuery(q);
    setCategory("All");
    setOrientation("any");
  };

  return (
    <>
      <div className="toolbar">
        <div className="search" role="search">
          <Search size={20} aria-hidden />
          <label htmlFor="explore-search" className="sr-only">Filter photos</label>
          <input
            id="explore-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by subject, tag or photographer"
            autoComplete="off"
          />
        </div>
        <div className="toolbar__row">
          <div className="chips" role="group" aria-label="Category">
            {(["All", ...CATEGORIES] as CategoryFilter[]).map((c) => (
              <button key={c} type="button" className="chip" aria-pressed={category === c} onClick={() => setCategory(c)}>
                {c}
              </button>
            ))}
          </div>
          <label className="result-count" style={{ display: "flex", alignItems: "center", gap: 10 }}>
            Orientation
            <select className="select" value={orientation} onChange={(e) => setOrientation(e.target.value as OrientationFilter)}>
              <option value="any">Any</option>
              <option value="landscape">Landscape</option>
              <option value="portrait">Portrait</option>
              <option value="square">Square</option>
            </select>
          </label>
        </div>
        <p className="result-count" aria-live="polite">
          {results.length} {results.length === 1 ? "photo" : "photos"}
        </p>
      </div>

      <div style={{ paddingBottom: "var(--space-3xl)" }}>
        {results.length > 0 ? (
          <PhotoGrid photos={results} />
        ) : (
          <div className="empty">
            <SearchX size={32} aria-hidden className="muted" />
            <h2 style={{ fontSize: "1.25rem" }}>No photos match {query ? <>&ldquo;{query}&rdquo;</> : "these filters"}</h2>
            <p className="muted">Try a broader word, or one of these popular searches:</p>
            <div className="chips">
              {SUGGESTIONS.map((s) => (
                <button key={s} type="button" className="chip" onClick={() => reset(s)}>{s}</button>
              ))}
              <button type="button" className="chip" onClick={() => reset()}>Clear all filters</button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
