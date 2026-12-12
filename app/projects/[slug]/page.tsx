import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { productScreens } from "@/lib/corporate";
import { projects, getProject } from "@/lib/projects";
import { whatsappNumber } from "@/lib/site";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return { title: "Project not found" };
  return {
    title: `${p.name} — ${p.category}`,
    description: p.description,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: {
      title: `${p.name} | Nile AI Solutions`,
      description: p.description,
      url: `/projects/${p.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: p.name,
      description: p.description,
    },
  };
}
export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: p.name,
        description: p.description,
        url: p.url,
        image: `https://nileai.solutions${p.logo}`,
        applicationCategory:
          p.slug === "nile-rush"
            ? "GameApplication"
            : p.slug === "nileschools"
              ? "EducationalApplication"
              : "BusinessApplication",
        operatingSystem: "Web",
        featureList: p.features,
        creator: {
          "@type": "Organization",
          name: "Nile AI Solutions",
          url: "https://nileai.solutions",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://nileai.solutions",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: "https://nileai.solutions/projects",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: p.name,
            item: `https://nileai.solutions/projects/${p.slug}`,
          },
        ],
      },
    ],
  };
  return (
    <>
      <main id="main-content">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />

        <section className="wrap section">
          <Link href="/projects#products" className="go breadcrumb">
            <ArrowLeft size={17} /> Our products
          </Link>
          <div className="service-split product-hero">
            <div className="page-intro">
              <p className="label">{p.category}</p>
              <h1>{p.name}</h1>
              <h2>{p.title}</h2>
              <p>{p.description}</p>
              {p.slug === "nilestock" && (
                <p>
                  <strong>Paid plans from UGX 9,500/month.</strong>
                </p>
              )}
              <div className="actions">
                <a className="btn ink" href={p.url}>
                  Visit {p.name}
                  <ArrowUpRight size={18} />
                </a>
                <a
                  className="go"
                  href={
                    "https://wa.me/" +
                    whatsappNumber +
                    "?text=" +
                    encodeURIComponent(
                      "Hello Nile AI Solutions. I’d like a demonstration of " +
                        p.name +
                        ".",
                    )
                  }
                >
                  Request a demo <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
            {productScreens[p.slug] ? (
              <div className="screen">
                <Image
                  src={"/showcase/" + productScreens[p.slug] + ".webp"}
                  alt={p.name + " website"}
                  width={1280}
                  height={830}
                  sizes="(max-width:800px) 95vw, 44vw"
                />
              </div>
            ) : (
              <div
                className="product-art"
                style={{ "--tint": p.color } as CSSProperties}
              >
                <Image
                  src={p.logo}
                  width={106}
                  height={106}
                  unoptimized
                  alt=""
                />
                <span>{p.name}</span>
              </div>
            )}
          </div>
        </section>
        <section className="wash">
          <div className="wrap section service-split">
            <div className="copy">
              <p className="label">Inside {p.name}</p>
              <h2>{p.audience}</h2>
              <p>{p.story}</p>
              <Link href="/#quotation" className="go">
                Discuss a custom system <ArrowUpRight size={17} />
              </Link>
            </div>
            <ul className="checklist">
              {p.features.map((f) => (
                <li key={f}>
                  <Check size={19} />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </>
  );
}
