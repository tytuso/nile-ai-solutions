import Link from "next/link";
import { ArrowUpRight, Mail, Clock, MapPin } from "lucide-react";
import { offers } from "@/lib/corporate";

import { businessEmail, consultationUrl, whatsappNumber } from "@/lib/site";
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

export { Stories } from "./stories";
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
