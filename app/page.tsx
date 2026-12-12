import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Globe2, Plus } from "lucide-react";
import { WebsiteSchema } from "@/components/seo/website-schema";
import { WhatsApp } from "@/components/ui/whatsapp";
import { Reel } from "@/components/home/reel";
import { Workshop } from "@/components/home/workshop";
import {
  Contact,
  Ministry,
  ServicesList,
  Stories,
} from "@/components/home/sections";
import { getProject } from "@/lib/projects";
import { articles } from "@/lib/insights";
import { site, academyUrl, whatsappNumber, consultationUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: site.title },
  description: site.description,
  alternates: { canonical: "/" },
};

const faqs = [
  [
    "What does a website include?",
    "A complete website starts at UGX 230,000, including one year of hosting, an eligible domain and one month of complimentary updates. We agree on pages, features and renewal costs in the quotation.",
  ],
  [
    "Can you improve our current website or app?",
    "Yes. Share the link and tell us where visitors get stuck or which tasks take too long. We can review the design, mobile experience, speed and workflow before recommending changes.",
  ],
  [
    "Do you take on international projects?",
    "Yes. We work remotely from Uganda. Tell us your time zone and preferred currency so we can agree on communication, review dates and a written quote.",
  ],
  [
    "How do I know if I need custom software?",
    "Start with a task your team repeats. If an existing product covers it, try that first. A custom application makes sense when you need specific approvals, reports or connections to other systems.",
  ],
  [
    "How does the free AI consultation work?",
    "Send us a short description of the task you have in mind. In 20 minutes, we can discuss what information is available, what an AI tool could handle and where your team needs to stay involved.",
  ],
  [
    "What happens after launch?",
    "We agree on hosting, handover and support before launch. We can include training, ongoing maintenance or additional features in the scope.",
  ],
];

export default function Home() {
  return (
    <main id="main-content">
      <WebsiteSchema />
      <section className="river" id="home">
        <Image
          src="/showcase/current.webp"
          alt=""
          className="landscape"
          fill
          preload
          unoptimized
        />
        <div className="wrap hero-shell">
          <div className="intro">
            <p className="origin">
              <Globe2 size={17} strokeWidth={1.7} /> Based in Uganda <i />{" "}
              Working worldwide
            </p>
            <h1>
              Websites, apps
              <br />
              &amp; AI that grow
              <br />
              <em>your business.</em>
            </h1>
            <p className="lead">
              We build custom software and automate everyday work for businesses
              and public institutions in Uganda and beyond.
            </p>
            <div className="actions">
              <Link className="btn mint" href="#quotation">
                Start a project <ArrowUpRight size={19} />
              </Link>
              <a
                className="btn glass-btn"
                href={
                  "https://wa.me/" +
                  whatsappNumber +
                  "?text=" +
                  encodeURIComponent(
                    "Hello Nile AI Solutions, I’d like to discuss a project.",
                  )
                }
              >
                <WhatsApp />
                <span>
                  <span className="whatsapp-prefix">Chat on </span>WhatsApp
                </span>
              </a>
            </div>
          </div>
          <Reel />
        </div>
      </section>
      <nav className="product-line" aria-label="Featured products">
        <div className="wrap">
          <Link href="#products">
            Our products <ArrowRight size={16} />
          </Link>
          {["nilestock", "nileflow", "gulako", "applypilot", "zabuni-ai"].map(
            (slug) => {
              const p = getProject(slug)!;
              return (
                <Link key={slug} href={"/projects/" + slug}>
                  <Image
                    alt=""
                    src={p.logo}
                    width={33}
                    height={33}
                    unoptimized
                  />
                  {p.name}
                </Link>
              );
            },
          )}
        </div>
      </nav>
      <section id="services" className="wrap section">
        <div className="heading">
          <div>
            <p className="label">Services & pricing</p>
            <h2>What can we build for you?</h2>
          </div>
          <Link className="go" href="/services">
            Explore services <ArrowRight size={18} />
          </Link>
        </div>
        <ServicesList />
      </section>
      <div className="wash" id="projects">
        <Ministry />
      </div>
      <Workshop />
      <section className="wrap section split academy" id="academy">
        <div className="copy">
          <p className="label">Nile AI Academy</p>
          <h2>Learn AI by using it.</h2>
          <p>
            Bring a real task to a training session. Practise preparing a
            lesson, researching a topic or drafting a report, then learn how to
            check the result.
          </p>
          <p>
            Individual programmes cost UGX 200,000–500,000. We also offer school
            workshops, AI clubs and staff training.
          </p>
          <div className="actions">
            <a className="btn ink" href={academyUrl}>
              Explore the Academy <ArrowUpRight size={17} />
            </a>
            <Link href="/services/ai-consulting-training" className="go">
              Training enquiries <ArrowRight size={17} />
            </Link>
          </div>
        </div>
        <a className="screen" href={academyUrl}>
          <Image
            src="/showcase/academy.webp"
            width={1280}
            height={830}
            sizes="(max-width:800px) 92vw, 48vw"
            alt="Visit the Nile AI Academy website"
          />
        </a>
      </section>
      <section className="wash" id="about">
        <div className="wrap section about-grid">
          <div>
            <p className="label">About Nile AI Solutions</p>
            <h2>
              Built in Uganda.
              <br />
              Open to the world.
            </h2>
          </div>
          <div>
            <p>
              We’re a Ugandan software company. We build and support our own
              products alongside client projects, from retail systems for
              shopkeepers to digital services for public institutions.
            </p>
            <p>
              We start with a task you want to improve, agree on a scope and
              give you a working preview to review before launch.
            </p>
            <Link href="/projects" className="go">
              See our work <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
      <section className="wrap section" id="insights">
        <div className="heading">
          <div>
            <p className="label">Insights</p>
            <h2>Before you invest.</h2>
          </div>
          <Link className="go" href="/insights">
            All guides <ArrowRight size={18} />
          </Link>
        </div>
        <Stories items={[articles[1], articles[2], articles[5]]} />
      </section>
      <section className="wrap section faq">
        <div>
          <p className="label">FAQs</p>
          <h2>Project questions</h2>
          <a className="go" href={consultationUrl}>
            Book a free AI consultation <ArrowUpRight size={17} />
          </a>
        </div>
        <div>
          {faqs.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <Plus size={20} />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <Contact />
    </main>
  );
}
