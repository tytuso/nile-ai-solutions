import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { offers } from "@/lib/corporate";
import { getService, services } from "@/lib/services";
import { businessEmail, whatsappNumber, academyUrl, site } from "@/lib/site";
import { Contact } from "@/components/home/sections";
import { WhatsApp } from "@/components/ui/whatsapp";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.shortDescription,
    alternates: { canonical: "/services/" + service.slug },
    openGraph: {
      title: service.title,
      description: service.shortDescription,
      url: "/services/" + service.slug,
    },
  };
}
const briefs: Record<string, [string, string, string, string]> = {
  "web-development": [
    "Turn visits into enquiries.",
    "A visitor should be able to find your services, check your work and reach you from a phone. We plan each page around those steps.",
    "See the Ministry website project",
    "/projects#clients",
  ],
  "custom-software": [
    "Keep your team in sync.",
    "When staff enter the same order in three places, errors are hard to trace. We map the process and build one place to record, approve and report on it.",
    "Try an inventory example",
    "/#products",
  ],
  "ai-software-systems": [
    "Make your information easier to find.",
    "Give staff or customers a way to ask questions about your services and documents. We agree on the sources the assistant can use and when a person should take over.",
    "Explore NileFlow",
    "/projects/nileflow",
  ],
  "ai-agents-automation": [
    "Give every enquiry a next step.",
    "Route a new request to the right person, collect missing details and schedule a follow-up. We agree on which actions need approval before connecting your tools.",
    "Read the automation guide",
    "/insights/business-automation-uganda",
  ],
  "ai-consulting-training": [
    "Use AI with confidence.",
    "Practise with tasks from your classroom or workplace. Learn how to check the answers, handle sensitive information and decide where human review matters.",
    "Visit Nile AI Academy",
    academyUrl,
  ],
  "digital-marketing": [
    "Help customers find you.",
    "Connect a campaign to a landing page and a clear enquiry route. We can plan the message, create the assets and help you track which channels bring in requests.",
    "Explore Nile Graphics",
    "/projects/nile-graphics",
  ],
};
export default async function Service({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug),
    offer = offers.find((item) => item.path === slug);
  if (!service || !offer) notFound();
  const [heading, description, example, url] = briefs[slug];
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: offer.title,
    description: offer.text,
    url: site.url + "/services/" + slug,
    provider: { "@id": site.url + "/#organization" },
    areaServed: ["Uganda", "Worldwide"],
    serviceType: service.title,
  };
  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <section className="wrap section">
        <Link href="/services" className="go breadcrumb">
          <ArrowLeft size={17} /> All services
        </Link>
        <div className="service-split">
          <div className="page-intro">
            <p className="label">{offer.title}</p>
            <h1>{heading}</h1>
            <p>{description}</p>
            <div className="actions">
              <Link className="btn ink" href="#quotation">
                Request a quote <ArrowRight size={18} />
              </Link>
              <a
                href={
                  "https://wa.me/" +
                  whatsappNumber +
                  "?text=" +
                  encodeURIComponent(
                    "Hello Nile AI Solutions. I’d like to discuss " +
                      offer.title.toLowerCase() +
                      ".",
                  )
                }
                className="go"
              >
                <WhatsApp /> WhatsApp us
              </a>
            </div>
          </div>
          <aside className="price">
            <p>Pricing</p>
            <h2>{offer.price}</h2>
            <p>{offer.text}</p>
            {slug === "ai-software-systems" && (
              <p>Implementation and ongoing support are quoted separately.</p>
            )}
            {slug === "ai-consulting-training" && (
              <p>School and team sessions are quoted separately.</p>
            )}
            <a
              className="go"
              href={
                "mailto:" +
                businessEmail +
                "?subject=" +
                encodeURIComponent(offer.title)
              }
            >
              Ask about costs <ArrowUpRight size={16} />
            </a>
          </aside>
        </div>
      </section>
      <section className="wash">
        <div className="wrap section service-split">
          <div className="copy">
            <p className="label">Project scope</p>
            <h2>What’s possible</h2>
            <p>{service.description}</p>
            <Link className="go" href={url}>
              {example} <ArrowUpRight size={17} />
            </Link>
          </div>
          <ul className="checklist">
            {service.capabilities.map((c) => (
              <li key={c}>
                <Check size={19} />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Contact initial={offer.title} />
    </main>
  );
}
