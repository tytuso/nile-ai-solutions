import Link from "next/link";
import { BrandMark } from "@/components/ui/brand-mark";
import { offers } from "@/lib/corporate";
import {
  businessEmail,
  whatsappNumber,
  consultationUrl,
  academyUrl,
} from "@/lib/site";
import { ArrowUpRight } from "lucide-react";

const columns = [
  {
    label: "Explore",
    items: [
      ["Our work", "/projects"],
      ["Products", "/projects#products"],
      ["Academy", academyUrl],
      ["Insights", "/insights"],
      ["About us", "/#about"],
      ["Contact", "/#contact"],
    ],
  },
  {
    label: "Services",
    items: offers.map((o) => [o.title, "/services/" + o.path]),
  },
  {
    label: "In Uganda",
    items: [
      ["AI solutions", "/ai-solutions-uganda"],
      ["Software development", "/ai-software-development-uganda"],
      ["AI automation", "/ai-automation-uganda"],
      ["Free AI consultation", consultationUrl],
    ],
  },
];
export function Footer() {
  return (
    <footer className="site-foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Link
              href="/#home"
              className="wordmark"
              aria-label="Nile AI Solutions home"
            >
              <BrandMark className="mark" />
              <span>
                Nile AI<small>Solutions</small>
              </span>
            </Link>
            <a href={"mailto:" + businessEmail}>{businessEmail}</a>
            <a href={"https://wa.me/" + whatsappNumber}>
              +256 753 523 529 <ArrowUpRight size={15} />
            </a>
          </div>
          {columns.map((c) => (
            <nav aria-label={c.label} key={c.label}>
              <strong>{c.label}</strong>
              {c.items.map(([label, href]) => (
                <Link key={label} href={href}>
                  {label}
                </Link>
              ))}
            </nav>
          ))}
        </div>
        <div className="fineprint">
          <span>© {new Date().getFullYear()} Nile AI Solutions</span>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/responsible-ai">Responsible AI</Link>
        </div>
      </div>
    </footer>
  );
}
