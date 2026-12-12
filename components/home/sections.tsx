import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, Clock, MapPin } from "lucide-react";
import { offers } from "@/lib/corporate";
import { articles } from "@/lib/insights";
import {
  businessEmail,
  consultationUrl,
  ministryUrl,
  whatsappNumber,
} from "@/lib/site";
import { WhatsApp } from "@/components/ui/whatsapp";
import { EnquiryForm } from "./enquiry-form";

export function ServicesList() {
  return (
    <div className="offering-list">
      {offers.map(({ title, text, price, path, icon: Icon }) => (
        <Link href={"/services/" + path} key={path}>
          <Icon size={28} strokeWidth={1.6} />
          <h3>{title}</h3>
          <p>{text}</p>
          <strong>{price}</strong>
          <span className="disk">
            <ArrowUpRight size={21} />
          </span>
        </Link>
      ))}
    </div>
  );
}

export function Ministry() {
  return (
    <section id="clients" className="case split wrap section">
      <div className="case-visual">
        <Image
          className="case-photo"
          src="/showcase/ministry-workshop.webp"
          alt="Ministry workshop for district leaders in Gulu"
          width={900}
          height={600}
          sizes="(max-width:800px) 93vw, 50vw"
        />
        <Image
          className="case-ui"
          src="/showcase/explorer.webp"
          alt="Ministry directory for finding a local government office"
          width={1280}
          height={830}
          sizes="(max-width:800px) 62vw, 31vw"
        />
      </div>
      <div className="copy">
        <p className="label">Client work &nbsp; / &nbsp; Public sector</p>
        <h2>Ministry of Local Government</h2>
        <p>
          How can a citizen find the right office or get an answer without
          searching through dozens of pages?
        </p>
        <p>
          We modernised the Ugandan Ministry’s website and integrated NileFlow
          Go, an assistant that helps visitors find public information.
        </p>
        <div className="actions">
          <a className="btn ink" href={ministryUrl + "talk-to-us/"}>
            Try the assistant <ArrowUpRight size={17} />
          </a>
          <a className="go" href={ministryUrl}>
            Visit website <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

export function Stories({ items = articles }: { items?: typeof articles }) {
  return (
    <div className="stories">
      {items.map((a) => (
        <Link href={"/insights/" + a.slug} key={a.slug}>
          <span>{a.category}</span>
          <div>
            <h3>{a.title}</h3>
            <p>{a.description}</p>
          </div>
          <ArrowUpRight size={22} />
        </Link>
      ))}
    </div>
  );
}

export function Contact({ initial = "" }: { initial?: string }) {
  return (
    <section className="contact" id="contact">
      <div className="wrap section contact-grid">
        <div>
          <p className="label">Get a quote</p>
          <h2>
            What would you
            <br />
            like to build?
          </h2>
          <p>
            Tell us what you need. We’ll help define the scope, costs and next
            steps before you commit.
          </p>
          <div className="contacts">
            <a href={consultationUrl}>
              <Clock /> Free 20-minute AI consultation{" "}
              <ArrowUpRight size={16} />
            </a>
            <a href={"https://wa.me/" + whatsappNumber}>
              <WhatsApp /> +256 753 523 529
            </a>
            <a href={"mailto:" + businessEmail}>
              <Mail />
              {businessEmail}
            </a>
            <span>
              <MapPin /> Uganda · East Africa Time (UTC+3)
            </span>
          </div>
        </div>
        <EnquiryForm services={offers.map((o) => o.title)} initial={initial} />
      </div>
    </section>
  );
}
