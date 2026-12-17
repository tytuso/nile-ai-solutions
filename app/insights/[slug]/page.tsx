import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { articles } from "@/lib/insights";
import { Stories } from "@/components/home/sections";
import { site, consultationUrl } from "@/lib/site";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) return {};
  return {
    title: a.seoTitle ? { absolute: a.seoTitle } : a.title,
    description: a.description,
    alternates: { canonical: "/insights/" + slug },
    openGraph: {
      title: a.title,
      description: a.description,
      type: "article",
      url: "/insights/" + slug,
      publishedTime: a.date,
      authors: [site.name],
      ...(a.cover && { images: [{ ...a.cover, width: 1266, height: 1242 }] }),
    },
    ...(a.cover && {
      twitter: {
        card: "summary_large_image" as const,
        title: a.title,
        description: a.description,
        images: [a.cover],
      },
    }),
  };
}
export default async function Article({ params }: Props) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();
  const related = articles.filter((x) => x.slug !== slug).slice(0, 3);
  const news = a.category === "Company news";
  const schema = {
    "@context": "https://schema.org",
    "@type": news ? "NewsArticle" : "Article",
    ...(a.cover && { image: site.url + a.cover.url }),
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
            {a.cover && (
              <Image
                src={a.cover.url}
                alt={a.cover.alt}
                width={1266}
                height={1242}
                sizes="(max-width: 850px) 92vw, 790px"
                style={{ width: "100%", height: "auto", marginTop: 32, borderRadius: 16 }}
              />
            )}
            {a.sections.map((s) => (
              <section key={s.heading}>
                <h2>{s.heading}</h2>
                <p>{s.body}</p>
                {s.link && (
                  <p>
                    <a href={s.link.href} style={{ textDecoration: "underline", textUnderlineOffset: 4 }}>
                      {s.link.label}
                    </a>
                  </p>
                )}
              </section>
            ))}
            <p className="insight-meta">
              {news
                ? "Company news prepared with AI assistance."
                : "Company-authored guidance prepared with AI assistance. Product features, pricing and availability should be confirmed before purchase."}
            </p>
            <div className="insight-cta">
              <h2>{news ? "Talk to our team." : "Discuss your next step."}</h2>
              <Link href={news ? consultationUrl : a.href} className="btn ink">
                {news ? "Free AI consultation" : a.cta}
                <ArrowRight size={16} />
              </Link>
              <Link href={news ? a.href : "/#quotation"} className="btn line">
                {news ? a.cta : "Request a quotation"}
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
