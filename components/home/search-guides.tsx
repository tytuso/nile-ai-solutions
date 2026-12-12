"use client";
import { type ReactNode, useState } from "react";
import { Search } from "lucide-react";
export function SearchGuides({
  titles,
  children,
}: {
  titles: string[];
  children: ReactNode;
}) {
  const [query, setQuery] = useState("");
  const hidden = titles.flatMap((text, i) =>
    query
      .toLowerCase()
      .trim()
      .split(/\s+/)
      .every((word) => text.toLowerCase().includes(word))
      ? []
      : [i + 1],
  );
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
        {hidden.length === titles.length
          ? "No guides found. Try another topic."
          : titles.length - hidden.length + " guides"}
      </p>
      <style>
        {hidden
          .map(
            (i) =>
              ".guide-search .stories > a:nth-child(" + i + "){display:none}",
          )
          .join("")}
      </style>
      {children}
    </div>
  );
}
