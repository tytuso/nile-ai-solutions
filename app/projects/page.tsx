import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ProjectCard } from "@/components/projects/project-card";
import { projects } from "@/lib/projects";
export const metadata: Metadata = {
  title: "Our Projects | Websites, Business Software & AI Products",
  description:
    "Explore completed Nile AI Solutions projects: Nile Graphics, NileStock, ApplyPilot, BizDocs AI, NileSchools, Zabuni AI and Nile Rush. See features and visit each live product.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Ideas made real | Nile AI projects",
    description:
      "Explore our completed business systems, AI tools and browser experiences.",
    url: "/projects",
  },
};
export default function ProjectsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Nile AI Solutions projects",
    url: "https://nileai.solutions/projects",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.name,
        url: `https://nileai.solutions/projects/${p.slug}`,
      })),
    },
  };
  return (
    <>
      <Header />
      <main id="main-content">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
        <div className="corp-portfolio">
          <div className="corp-wrap corp-section">
            <p className="kicker">
              <i /> Portfolio
            </p>
            <h1>Our work</h1>
            <nav className="portfolio-tabs" aria-label="Portfolio categories">
              <a href="#clients">Client projects</a>
              <a href="#products">Internal products</a>
              <a href="#demonstrations">Demonstrations</a>
            </nav>
            <section id="clients" className="portfolio-case">
              <Image
                src="/showcase/ministry-workshop.webp"
                alt="Ministry workshop for district leaders in Gulu"
                width={900}
                height={600}
              />
              <div>
                <p className="kicker">
                  <i /> Client projects
                </p>
                <h2>Ministry of Local Government</h2>
                <p>
                  Website modernization and integration of the NileFlow Go
                  public information assistant for Uganda’s Ministry of Local
                  Government.
                </p>
                <a
                  className="inline-action"
                  href="https://molg.go.ug/talk-to-us/"
                >
                  Visit the Ministry assistant <ArrowUpRight size={15} />
                </a>
              </div>
            </section>
            <section id="products" className="portfolio-products">
              <h2>Internal products</h2>
              <div className="project-grid">
                {projects.map((p, i) => (
                  <ProjectCard key={p.slug} project={p} index={i} />
                ))}
              </div>
            </section>
            <section id="demonstrations" className="portfolio-case">
              <Image
                src="/showcase/workspace.webp"
                alt="Public NileStock demo workspace showing retail inventory and sales tools"
                width={1280}
                height={830}
              />
              <div>
                <p className="kicker">
                  <i /> Demonstrations
                </p>
                <h2>NileStock demo workspace</h2>
                <p>
                  Open NileStock and select “Preview workspace” to explore the
                  point of sale, inventory and reporting tools with
                  demonstration data.
                </p>
                <a className="inline-action" href="https://nilestock.shop/">
                  Open NileStock <ArrowUpRight size={15} />
                </a>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
