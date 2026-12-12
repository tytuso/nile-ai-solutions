import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { ServicesList, Contact } from "@/components/home/sections";
import { consultationUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Website, App & AI Services and Pricing",
  description:
    "Compare Nile AI Solutions services, from websites starting at UGX 230,000 to custom software, AI assistants, automation and training. Request a scoped quotation.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services and pricing | Nile AI Solutions",
    url: "/services",
    description:
      "Compare website, application, AI and training options for your organisation.",
  },
};
export default function Services() {
  return (
    <main id="main-content">
      <section className="wrap section">
        <div className="page-intro">
          <p className="label">What we do</p>
          <h1>Services &amp; pricing.</h1>
          <p>
            Compare starting prices in Ugandan shillings. For an international
            quote, include your preferred currency and location.
          </p>
        </div>
        <ServicesList />
        <a className="go consult" href={consultationUrl}>
          Book a free 20-minute AI consultation <ArrowUpRight size={17} />
        </a>
      </section>
      <Contact />
    </main>
  );
}
