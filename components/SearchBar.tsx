"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";

export default function SearchBar({ size = "md", initial = "" }: { size?: "md" | "lg"; initial?: string }) {
  const router = useRouter();
  const [q, setQ] = useState(initial);

  return (
    <form
      role="search"
      className={`search ${size === "lg" ? "search--lg" : ""}`}
      onSubmit={(e) => {
        e.preventDefault();
        const query = q.trim();
        router.push(query ? `/explore?q=${encodeURIComponent(query)}` : "/explore");
      }}
    >
      <Search size={20} aria-hidden />
      <label htmlFor="site-search" className="sr-only">Search photos</label>
      <input
        id="site-search"
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search photos: mountains, coffee, portraits…"
        autoComplete="off"
      />
      <button type="submit" className={`btn btn--primary ${size === "lg" ? "btn--lg" : ""}`}>Search</button>
    </form>
  );
}
