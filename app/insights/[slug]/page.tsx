import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { articles } from "@/lib/insights";
import { Stories } from "@/components/home/sections";
import { site } from "@/lib/site";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.description,
    alternates: { canonical: "/insights/" + slug },
    openGraph: {
      title: a.title,
      description: a.description,
      type: "article",
      url: "/insights/" + slug,
      publishedTime: a.date,
      authors: [site.name],
    },
  };
}
export default async function Article({ params }: Props) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();
  const related = articles.filter((x) => x.slug !== slug).slice(0, 3);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    datePublished: a.date,
    dateModified: a.date,
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    mainEntityOfPage: site.url + "/insights/" + slug,
    inLanguage: "en-UG",
  };
  return (
    <>
      <main id="main-content" className="journal">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
        <div className="wrap section">
          <article className="insight-article">
            <Link href="/insights" className="go">
              ← All insights
            </Link>
            <p className="label">
              <i />
              {a.category}
            </p>
            <h1>{a.title}</h1>
            <p className="insight-meta">
              Nile AI Solutions ·{" "}
              <time dateTime={a.date}>
                {new Date(a.date).toLocaleDateString("en-GB", {
                  dateStyle: "long",
                  timeZone: "UTC",
                })}
              </time>
            </p>
            <p className="insight-intro">{a.intro}</p>
            {a.sections.map((s) => (
              <section key={s.heading}>
                <h2>{s.heading}</h2>
                <p>{s.body}</p>
              </section>
            ))}
            <p className="insight-meta">
              Company-authored guidance prepared with AI assistance. Product
              features, pricing and availability should be confirmed before
              purchase.
            </p>
            <div className="insight-cta">
              <h2>Discuss your next step.</h2>
              <Link href={a.href} className="btn ink">
                {a.cta}
                <ArrowRight size={16} />
              </Link>
              <Link href="/#quotation" className="btn line">
                Request a quotation
              </Link>
            </div>
          </article>
          <div className="heading">
            <h2>Continue reading</h2>
          </div>
          <Stories items={related} />
        </div>
      </main>
    </>
  );
}
