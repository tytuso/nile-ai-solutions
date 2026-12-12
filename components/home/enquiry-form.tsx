"use client";
import { useState, useRef, useEffect, type FormEvent } from "react";
import { ArrowUpRight, Mail, Copy, Check } from "lucide-react";
import { businessEmail, whatsappNumber } from "@/lib/site";
import { WhatsApp } from "@/components/ui/whatsapp";

export function EnquiryForm({
  services,
  initial = "",
}: {
  services: string[];
  initial?: string;
}) {
  const [message, setMessage] = useState("");
  const [subject, setSubject] = useState("");
  const [copied, copy] = useState(false);
  const draft = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (message && draft.current) {
      draft.current.focus({ preventScroll: true });
      draft.current.scrollIntoView({ block: "nearest" });
    }
  }, [message]);
  function prepare(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const field = (name: string) => String(data.get(name) || "").trim();
    for (const key of ["name", "details"]) {
      if (!field(key)) {
        const el = e.currentTarget.elements.namedItem(key) as
          HTMLInputElement | HTMLTextAreaElement;
        el.setCustomValidity("Please add a few words here.");
        el.reportValidity();
        return;
      }
    }
    const title = field("goal") + " — " + field("service");
    setSubject(title);
    setMessage(
      [
        "Hello Nile AI Solutions,",
        title,
        field("details"),
        field("budget") && "Budget: " + field("budget"),
        field("timing") && "Timing: " + field("timing"),
        field("name"),
      ]
        .filter(Boolean)
        .join("\n\n"),
    );
  }
  return (
    <form
      id="quotation"
      className="brief"
      onSubmit={prepare}
      onChange={(e) => {
        const el = e.target;
        if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement)
          el.setCustomValidity("");
        setMessage("");
        copy(false);
      }}
    >
      <div className="pair">
        <label>
          Your name
          <input
            name="name"
            required
            autoComplete="name"
            placeholder="Full name"
            maxLength={90}
          />
        </label>
        <label>
          I’d like
          <select name="goal">
            <option>A quotation</option>
            <option>A free AI consultation</option>
            <option>A product demonstration</option>
            <option>General information</option>
          </select>
        </label>
      </div>
      <label>
        What do you need?
        <select
          name="service"
          defaultValue={initial || "Help choosing a service"}
        >
          {services.map((name) => (
            <option key={name}>{name}</option>
          ))}
          <option>Product enquiry</option>
          <option>Help choosing a service</option>
        </select>
      </label>
      <label>
        Project details
        <textarea
          name="details"
          maxLength={1200}
          rows={3}
          required
          placeholder="What would you like to build or improve, and who is it for?"
        />
      </label>
      <div className="pair">
        <label>
          Budget (optional)
          <input
            name="budget"
            placeholder="Amount and currency"
            maxLength={60}
          />
        </label>
        <label>
          Timing (optional)
          <input
            name="timing"
            placeholder="Target launch date"
            maxLength={80}
          />
        </label>
      </div>
      {!message && (
        <>
          <button type="submit" className="btn ink">
            Review enquiry <ArrowUpRight size={18} />
          </button>
          <p>Choose WhatsApp or email after reviewing your message.</p>
        </>
      )}
      <div aria-live="polite">
        {message && (
          <div ref={draft} tabIndex={-1} className="draft">
            <strong>Your message</strong>
            <p>{message}</p>
            <div className="actions">
              <a
                className="btn ink"
                target="_blank"
                rel="noopener noreferrer"
                href={
                  "https://wa.me/" +
                  whatsappNumber +
                  "?text=" +
                  encodeURIComponent(message)
                }
              >
                <WhatsApp /> Open WhatsApp
              </a>
              <a
                className="btn line"
                href={
                  "mailto:" +
                  businessEmail +
                  "?subject=" +
                  encodeURIComponent(subject) +
                  "&body=" +
                  encodeURIComponent(message)
                }
              >
                <Mail size={18} /> Open email
              </a>
              <button
                type="button"
                className="go"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(message);
                    copy(true);
                  } catch {
                    copy(false);
                    const content = document.querySelector(".draft p");
                    if (content)
                      window.getSelection()?.selectAllChildren(content);
                  }
                }}
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <p>
              Send from your chosen app. You can edit the fields above to change
              this draft.
            </p>
          </div>
        )}
      </div>
    </form>
  );
}
