"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Minus,
  Plus,
  RotateCcw,
  ShoppingBag,
} from "lucide-react";
import { consultationUrl } from "@/lib/site";
import { getProject } from "@/lib/projects";

const questions = [
  [
    "What does a website cost?",
    "A complete website starts at UGX 230,000. That includes one year of hosting, an eligible domain and one month of complimentary updates.",
  ],
  [
    "Can you work with us remotely?",
    "Yes. We can agree on a project scope, review a preview together and plan handover remotely.",
  ],
  [
    "Can I speak to a person?",
    "Yes. Use our contact form to share your request with the Nile AI Solutions team by WhatsApp or email.",
  ],
];
function AssistantDemo() {
  const [q, setQ] = useState(0);
  return (
    <div className="assistant-demo">
      <div className="question">{questions[q][0]}</div>
      <div className="answer" aria-live="polite">
        {questions[q][1]}
      </div>
      <div className="suggestions">
        {questions.map(([text], i) => (
          <button key={text} aria-pressed={q === i} onClick={() => setQ(i)}>
            {text}
          </button>
        ))}
      </div>
    </div>
  );
}
function SaleDemo() {
  const [units, setUnits] = useState(1);
  const [sold, sell] = useState(0);
  const money = (n: number) => "UGX " + (n * 15000).toLocaleString("en-US");
  return (
    <div className="sale-demo">
      <div className="basket">
        <ShoppingBag size={26} />
        <div>
          <b>Ground coffee · 250 g</b>
          <p>{money(1)} each</p>
        </div>
        <div className="counter">
          <button
            aria-label="Remove one"
            disabled={units <= 1}
            onClick={() => setUnits(units - 1)}
          >
            <Minus size={16} />
          </button>
          <strong>{units}</strong>
          <button
            aria-label="Add one"
            disabled={units >= 12 - sold}
            onClick={() => setUnits(units + 1)}
          >
            <Plus size={16} />
          </button>
        </div>
      </div>
      <div className="basket-summary" aria-live="polite">
        <div>
          <span>In stock</span>
          <b>{12 - sold} bags</b>
        </div>
        <div>
          <span>Sales</span>
          <b>{money(sold)}</b>
        </div>
      </div>
      {sold > 0 && (
        <p role="status">
          <Check size={16} /> Sale recorded. Inventory updated.
        </p>
      )}
      <div className="basket-actions">
        <button
          className="btn ink"
          disabled={sold === 12}
          onClick={() => {
            sell(sold + units);
            setUnits(1);
          }}
        >
          {sold < 12 ? "Sell for " + money(units) : "Sold out"}
        </button>
        <button
          className="go"
          onClick={() => {
            sell(0);
            setUnits(1);
          }}
        >
          <RotateCcw size={15} /> Reset
        </button>
      </div>
    </div>
  );
}

const demos = [
  [
    "nileflow",
    "Answer an enquiry.",
    "Choose a question to see how NileFlow can guide visitors from a pricing enquiry to a conversation with your team.",
  ],
  [
    "nilestock",
    "Record a sale.",
    "Change the quantity, make a sample sale and see how the stock count and sales total change together.",
  ],
];
export function Workshop({ id = "products" }: { id?: string }) {
  const [selected, select] = useState(0);
  const [slug, title, copy] = demos[selected];
  const p = getProject(slug)!;
  return (
    <section id={id} className="lab section">
      <div className="wrap">
        <div className="heading">
          <div>
            <p className="label">Product demos</p>
            <h2>See the software at work.</h2>
          </div>
          <Link className="go" href="/projects#products">
            All products <ArrowRight size={18} />
          </Link>
        </div>
        <div className="lab-grid">
          <div className="lab-intro">
            <div className="switcher" role="group" aria-label="Product demo">
              {demos.map(([id], i) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={i === selected}
                  onClick={() => select(i)}
                >
                  {getProject(id)!.name}
                </button>
              ))}
            </div>
            <h3>{title}</h3>
            <p>{copy}</p>
            <div className="actions">
              {id === "products" && slug === "nileflow" ? (
                <a className="btn mint" href={consultationUrl}>
                  Book a free AI consultation <ArrowUpRight size={18} />
                </a>
              ) : (
                <a className="btn mint" href={p.url}>
                  Open {p.name} <ArrowUpRight size={18} />
                </a>
              )}
              <Link href={"/projects/" + p.slug} className="go">
                Features <ArrowRight size={16} />
              </Link>
            </div>
          </div>
          <div className="sample">
            <div className="sample-title">
              <Image src={p.logo} alt="" unoptimized width={28} height={28} />
              {p.name}
              <small>
                {slug === "nileflow" ? "Scripted example" : "Sample data"}
              </small>
            </div>
            {slug === "nileflow" ? <AssistantDemo /> : <SaleDemo />}
          </div>
        </div>
      </div>
    </section>
  );
}
