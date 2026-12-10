"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { businessEmail, whatsappNumber } from "@/lib/site";

export function EnquiryForm() {
  const [draft, setDraft] = useState<{ href: string; channel: string } | null>(
    null,
  );
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name")).trim();
    const body = String(data.get("details")).trim();
    if (!name || !body) {
      const field = event.currentTarget.elements.namedItem(
        name ? "details" : "name",
      ) as HTMLInputElement | HTMLTextAreaElement;
      field.setCustomValidity("Please add a few words here.");
      field.reportValidity();
      return;
    }
    const topic = String(data.get("topic"));
    const message = `Hello Nile AI Solutions,\n\n${topic}\n\n${body}\n\n${name}`;
    const channel = String(data.get("channel"));
    const href =
      channel === "WhatsApp"
        ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
        : `mailto:${businessEmail}?subject=${encodeURIComponent(topic)}&body=${encodeURIComponent(message)}`;
    setDraft({ href, channel });
  }
  return (
    <form
      className="corp-form"
      id="quotation"
      onSubmit={prepare}
      onChange={(event) => {
        setDraft(null);
        const field: EventTarget = event.target;
        if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
          field.setCustomValidity("");
        }
      }}
    >
      <h3>Project enquiry</h3>
      <div className="form-pair">
        <label>
          Your name
          <input name="name" required maxLength={100} autoComplete="name" />
        </label>
        <label>
          How can we help?
          <select name="topic">
            <option>Quotation request</option>
            <option>Consultation request</option>
            <option>General enquiry</option>
          </select>
        </label>
      </div>
      <label>
        Project details
        <textarea
          name="details"
          required
          maxLength={1400}
          rows={3}
          placeholder="What would you like to build or improve?"
        />
      </label>
      <label>
        Send via
        <select name="channel">
          <option>WhatsApp</option>
          <option>Email</option>
        </select>
      </label>
      <button className="corp-button primary" type="submit">
        Prepare enquiry <ArrowUpRight size={16} />
      </button>
      <div aria-live="polite">
        {draft ? (
          <p>
            Your draft is ready.{" "}
            <a
              className="form-send"
              href={draft.href}
              target={draft.channel === "WhatsApp" ? "_blank" : undefined}
              rel="noopener noreferrer"
            >
              Open {draft.channel} to send <ArrowUpRight size={13} />
            </a>
          </p>
        ) : (
          <p>
            You can review your message in WhatsApp or your email app before
            sending.
          </p>
        )}
      </div>
    </form>
  );
}
