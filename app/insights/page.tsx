import type { Metadata } from "next";
import { Stories } from "@/components/home/sections";
import { articles } from "@/lib/insights";
import { SearchGuides } from "@/components/home/search-guides";
export const metadata: Metadata = {
  title: "AI Insights | Practical Technology Guides for Uganda",
  description:
    "Practical guides on selecting AI companies, websites, automation, retail software, procurement and AI education in Uganda.",
  alternates: { canonical: "/insights" },
  openGraph: {
    title: "Nile AI Insights",
    url: "/insights",
    description: "Practical technology guides for Ugandan organisations.",
  },
};
export default function Insights() {
  return (
    <main id="main-content" className="wrap section">
      <div className="page-intro">
        <p className="label">Nile AI Insights</p>
        <h1>Technology guides.</h1>
        <p>Compare costs, assess software and plan your next project.</p>
      </div>
      <SearchGuides
        titles={articles.map(
          (a) => a.title + " " + a.category + " " + a.description,
        )}
      >
        <Stories />
      </SearchGuides>
    </main>
  );
}
