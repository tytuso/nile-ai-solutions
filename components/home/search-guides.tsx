"use client";
import { useState } from "react";
import { Search } from "lucide-react";
import { Stories, type Story } from "./stories";
export function SearchGuides({ items }: { items: Story[] }) {
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().trim().split(/\s+/);
  const results = items.filter((a) => {
    const text = [a.title, a.description, a.category].join(" ").toLowerCase();
    return words.every((word) => text.includes(word));
  });
  return (
    <div className="guide-search">
      <label>
        <Search size={20} />
        <input
          type="search"
          placeholder="Search guides"
          aria-label="Search guides"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
      <p role="status">
        {results.length === 0
          ? "No guides found. Try another topic."
          : results.length === 1
            ? "1 guide"
            : results.length + " guides"}
      </p>
      <Stories items={results} />
    </div>
  );
}
