import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Ministry } from "@/components/projects/ministry";
import { whatsappNumber } from "@/lib/site";
import { projects } from "@/lib/projects";
import { Workshop } from "@/components/home/workshop";
export const metadata: Metadata = {
  title: "Portfolio | Client Projects, Software and AI Products",
  description:
    "Explore the Ministry of Local Government website project, all nine Nile AI products and interactive examples for inventory and customer service.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Our work | Nile AI Solutions",
    description:
      "Explore client work, our own software and interactive demonstrations.",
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
        url: "https://nileai.solutions/projects/" + p.slug,
      })),
    },
  };
  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <div className="wash">
        <div className="wrap work-nav">
          <div className="page-intro">
            <p className="label">Portfolio</p>
            <h1>Our work.</h1>
          </div>
          <nav aria-label="Portfolio sections">
            <a href="#clients">Client work</a>
            <a href="#products">Our products</a>
            <a href="#demonstrations">Demos</a>
          </nav>
        </div>
      </div>
      <Ministry />
      <section className="wrap catalogue section" id="products">
        <div className="heading">
          <div>
            <p className="label">Built by Nile AI Solutions</p>
            <h2>Our products.</h2>
          </div>
          <a
            href={
              "https://wa.me/" +
              whatsappNumber +
              "?text=" +
              encodeURIComponent(
                "Hello Nile AI Solutions, I’d like to arrange a product demonstration.",
              )
            }
            className="go"
          >
            Request a demo <ArrowUpRight size={17} />
          </a>
        </div>
        {projects.map((p) => (
          <div key={p.slug} className="product-row">
            <Link href={"/projects/" + p.slug}>
              <Image src={p.logo} alt="" width={44} height={44} unoptimized />
              <span>
                {p.name}
                <small>{p.category}</small>
              </span>
            </Link>
            <p>{p.description}</p>
            <div>
              <Link className="go" href={"/projects/" + p.slug}>
                Details <ArrowRight size={16} />
              </Link>
              <a className="go" href={p.url} aria-label={"Open " + p.name}>
                Open <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        ))}
      </section>
      <div id="demonstrations">
        <Workshop id="examples" />
      </div>
      <section className="wrap section split academy">
        <div className="copy">
          <p className="label">Retail software</p>
          <h2>Explore the full workspace.</h2>
          <p>
            Open NileStock and select “Preview workspace” to explore point of
            sale, inventory and reports with demonstration data.
          </p>
          <a className="btn ink" href="https://nilestock.shop/">
            Open NileStock <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="screen">
          <Image
            src="/showcase/workspace.webp"
            alt="NileStock demonstration workspace"
            width={1280}
            height={830}
            sizes="(max-width:800px) 92vw, 48vw"
          />
        </div>
      </section>
    </main>
  );
}
