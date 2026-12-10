import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Plus,
  MessageCircle,
  Mail,
  MapPin,
} from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WebsiteSchema } from "@/components/seo/website-schema";
import { EnquiryForm } from "@/components/home/enquiry-form";
import { projects } from "@/lib/projects";
import { offers } from "@/lib/corporate";
import {
  site,
  academyUrl,
  businessEmail,
  consultationUrl,
  ministryUrl,
  whatsappNumber,
} from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: site.title,
  },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: site.title,
    description: site.description,
    siteName: site.name,
    url: "/",
  },
};
const faqs = [
  [
    "What AI solutions can Nile AI Solutions build for my business?",
    "We build AI assistants, business automation, company websites, web applications, business management systems and progressive web apps for organisations in Uganda and across Africa. We start with what your customers or team need to do, then recommend the right scope.",
  ],
  [
    "Are Nile AI, Nile AI Solutions and Nile SI Solutions the same company?",
    "Yes. Nile AI Solutions is our company name, often shortened to Nile AI. Nile SI Solutions refers to the same team’s Super Intelligence vision. Our products, services and contact details are all here at nileai.solutions.",
  ],
  [
    "Can you improve a website or system I already have?",
    "Yes. We can review your current website or system and discuss improvements to its design, mobile experience, performance and workflows. Share the existing link when you contact us.",
  ],
  [
    "How much will my project cost?",
    "Cost depends on the pages, features, integrations and level of support you need. Tell us your requirements and budget, and we will provide a scoped quotation before development begins.",
  ],
  [
    "Do you work with businesses outside Uganda?",
    "Yes. We are based in Uganda and can work remotely with clients elsewhere. We agree on requirements, communication and delivery milestones at the start.",
  ],
  [
    "What happens after the website launches?",
    "We agree on handover, hosting and any ongoing maintenance before launch. Training, updates and further improvements can be included in the project scope.",
  ],
];

const featured = ["nilestock", "gulako", "applypilot"];
const whatsapp = `https://wa.me/${whatsappNumber}`;

export default function Home() {
  return (
    <>
      <Header />
      <WebsiteSchema />
      <main id="main-content" className="corp-home">
        <section id="home" className="corp-wrap corp-hero">
          <div>
            <p className="kicker">
              <i /> AI & software development · Uganda
            </p>
            <h1>
              Building a <em>smarter</em> digital future.
            </h1>
            <p className="hero-intro">
              We build websites, business software and AI assistants that help
              organisations reach customers and simplify everyday work.
            </p>
            <div className="corp-actions">
              <Link href="#quotation" className="corp-button primary">
                Request a quotation <ArrowUpRight size={17} />
              </Link>
              <a href={consultationUrl} className="corp-button outline">
                Book a consultation <ArrowRight size={16} />
              </a>
            </div>
            <a href={whatsapp} className="whatsapp-link">
              <MessageCircle size={16} /> Enquire on WhatsApp
            </a>
          </div>
          <a href="#ministry" className="hero-feature">
            <Image
              src="/showcase/ministry-workshop.webp"
              alt="District leaders at a Ministry of Local Government workshop in Gulu"
              fill
              sizes="(max-width: 850px) 100vw, 50vw"
              priority
            />
            <div className="feature-caption">
              <div>
                <span>Featured client project</span>
                <strong>Ministry of Local Government</strong>
                <small>Website modernization & AI integration</small>
              </div>
              <span className="arrow-disc">
                <ArrowUpRight />
              </span>
            </div>
          </a>
        </section>
        <div className="product-ribbon">
          <div className="corp-wrap">
            <span className="ribbon-label">Our products</span>
            {["nilestock", "gulako", "applypilot", "zabuni-ai", "nileflow"].map(
              (slug) => {
                const p = projects.find((p) => p.slug === slug)!;
                return (
                  <Link href={`/projects/${p.slug}`} key={slug}>
                    <Image
                      src={p.logo}
                      alt=""
                      width={24}
                      height={24}
                      unoptimized
                    />
                    {p.name}
                  </Link>
                );
              },
            )}
          </div>
        </div>
        <section id="services" className="corp-wrap corp-section">
          <div className="corp-heading">
            <div>
              <p className="kicker">
                <i /> Services
              </p>
              <h2>What we can build for you.</h2>
            </div>
            <Link className="inline-action" href="/services">
              All services <ArrowRight size={16} />
            </Link>
          </div>
          <div className="offer-grid">
            {offers.map(({ title, text, price, path, icon: Icon }) => (
              <Link
                href={`/services/${path}`}
                className="offer-card"
                key={title}
              >
                <div className="offer-icon">
                  <Icon size={24} />
                  <ArrowUpRight size={16} />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
                <strong>{price}</strong>
              </Link>
            ))}
          </div>
        </section>
        <section id="ministry" className="ministry-band">
          <div className="corp-wrap ministry-grid">
            <div className="ministry-copy">
              <p className="kicker">
                <i /> Client project · Public sector
              </p>
              <h2>Ministry of Local Government</h2>
              <p>
                We modernized the Ministry’s website and integrated NileFlow Go.
                Citizens can explore district updates, find official
                publications and ask questions about Ministry services.
              </p>
              <a className="corp-button aqua" href={ministryUrl}>
                Visit the Ministry website <ArrowUpRight size={16} />
              </a>
              <a className="case-link" href="https://molg.go.ug/talk-to-us/">
                Explore the Ministry assistant <ArrowUpRight size={15} />
              </a>
            </div>
            <figure className="screen-frame">
              <div className="screen-bar">
                <i />
                <i />
                <i />
                <span>molg.go.ug/explorer</span>
              </div>
              <Image
                src="/showcase/explorer.webp"
                alt="District Explorer on the Ministry of Local Government website"
                width={1280}
                height={830}
                sizes="(max-width: 850px) 92vw, 48vw"
              />
            </figure>
          </div>
        </section>
        <section id="products" className="corp-wrap corp-section">
          <div className="corp-heading">
            <div>
              <p className="kicker">
                <i /> Product ecosystem
              </p>
              <h2>Software you can use today.</h2>
            </div>
            <Link className="inline-action" href="/projects#products">
              All products <ArrowRight size={16} />
            </Link>
          </div>
          <div className="product-cards">
            {featured.map((slug) => {
              const p = projects.find((p) => p.slug === slug)!;
              return (
                <Link
                  href={`/projects/${slug}`}
                  className={`product-tile tile-${slug}`}
                  key={slug}
                >
                  <div className="product-picture">
                    <Image
                      src={`/showcase/${slug}.webp`}
                      alt={`${p.name} website`}
                      width={1280}
                      height={830}
                      sizes="(max-width: 700px) 90vw, 30vw"
                    />
                  </div>
                  <div className="tile-copy">
                    <small>{p.category}</small>
                    <h3>
                      {p.name}
                      <ArrowUpRight size={19} />
                    </h3>
                    <p>{p.description}</p>
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="more-products">
            {projects
              .filter((p) => !featured.includes(p.slug))
              .map((p) => (
                <Link href={`/projects/${p.slug}`} key={p.slug}>
                  <Image
                    src={p.logo}
                    width={25}
                    height={25}
                    alt=""
                    unoptimized
                  />
                  {p.name}
                  <ArrowUpRight size={14} />
                </Link>
              ))}
          </div>
        </section>
        <section id="academy" className="academy-outer">
          <div className="corp-wrap academy-grid">
            <div>
              <p className="kicker">
                <i /> Education & professional training
              </p>
              <h2>Nile AI Academy</h2>
              <p>
                Practical AI training for students, educators and professionals.
                Explore school workshops, AI clubs and individual programmes
                built around the work you want to do.
              </p>
              <a className="corp-button primary" href={academyUrl}>
                Explore the Academy <ArrowUpRight size={16} />
              </a>
            </div>
            <a href={academyUrl} className="academy-image">
              <Image
                src="/showcase/academy.webp"
                width={1280}
                height={830}
                sizes="(max-width: 850px) 90vw, 43vw"
                alt="Nile AI Academy programme website"
              />
            </a>
          </div>
        </section>
        <section id="projects" className="corp-wrap corp-section">
          <div className="corp-heading">
            <div>
              <p className="kicker">
                <i /> Portfolio
              </p>
              <h2>Explore our work.</h2>
            </div>
          </div>
          <div className="portfolio-links">
            {[
              [
                "Client projects",
                "Public-sector website modernization and AI integration.",
                "/projects#clients",
              ],
              [
                "Internal products",
                "Our own software for retail, recruitment, education and more.",
                "/projects#products",
              ],
              [
                "Demonstrations",
                "Explore a retail workspace before choosing a system.",
                "/projects#demonstrations",
              ],
            ].map(([name, desc, href]) => (
              <Link href={href} key={name}>
                <h3>
                  {name}
                  <ArrowUpRight size={18} />
                </h3>
                <p>{desc}</p>
              </Link>
            ))}
          </div>
        </section>
        <div className="about-band">
          <div className="corp-wrap about-insights">
            <section id="about">
              <p className="kicker">
                <i /> About us
              </p>
              <h2>A technology studio based in Uganda.</h2>
              <p>
                Nile AI Solutions designs and develops software for African
                businesses and public institutions. Our experience building and
                supporting our own products shapes how we scope, test and
                deliver client projects.
              </p>
            </section>
            <section id="insights">
              <p className="kicker">
                <i /> AI Insights
              </p>
              <h2>Research & updates</h2>
              <p>
                Our forthcoming articles will cover practical AI, lessons from
                software development and company news.
              </p>
            </section>
          </div>
        </div>
        <section className="corp-wrap corp-section corp-faq">
          <div>
            <p className="kicker">
              <i /> Frequently asked questions
            </p>
            <h2>Before we begin.</h2>
          </div>
          <div>
            {faqs.map(([q, a]) => (
              <details className="faq" key={q}>
                <summary>
                  {q}
                  <Plus size={19} />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section id="contact" className="contact-outer">
          <div className="corp-wrap contact-grid">
            <div>
              <p className="kicker">
                <i /> Contact
              </p>
              <h2>Tell us about your project.</h2>
              <p>
                Share what you need, who it’s for and when you’d like to launch.
                We’ll help you define the scope and prepare a quotation.
              </p>
              <div className="contact-methods">
                <a href={`mailto:${businessEmail}`}>
                  <Mail size={18} />
                  {businessEmail}
                </a>
                <a href={whatsapp}>
                  <MessageCircle size={18} />
                  +256 753 523 529
                </a>
                <span>
                  <MapPin size={18} />
                  Uganda
                </span>
              </div>
            </div>
            <EnquiryForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
