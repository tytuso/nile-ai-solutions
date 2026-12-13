import type { Metadata } from "next";

import { articles } from "@/lib/insights";
import { SearchGuides } from "@/components/home/search-guides";
export const metadata: Metadata = {
  title: "AI News & Technology Guides for Uganda",
  description:
    "News from Nile AI Solutions and practical guides to AI integration, websites, automation, retail software and AI education in Uganda.",
  alternates: { canonical: "/insights" },
  openGraph: {
    title: "Nile AI Insights",
    url: "/insights",
    description: "Company news and practical technology guides for Ugandan organisations.",
  },
};
export default function Insights() {
  const latest = [...articles].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <main id="main-content" className="wrap section">
      <div className="page-intro">
        <p className="label">Nile AI Insights</p>
        <h1>News and guides.</h1>
        <p>Follow our work in Uganda and find practical advice for your next project.</p>
      </div>
      <SearchGuides
        items={latest.map(({ title, slug, description, category }) => ({
          title,
          slug,
          description,
          category,
        }))}
      />
    </main>
  );
}
