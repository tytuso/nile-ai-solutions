"use client";
import Script from "next/script";
import { useSyncExternalStore } from "react";
import { whatsappNumber, site } from "@/lib/site";
import { WhatsApp } from "./whatsapp";

// The widget validates the browser origin. Do not send requests from other hosts.
// Check at runtime so a reviewed build can also serve the approved domain.
const subscribe = () => () => {};
const getOrigin = () => window.location.origin;
const serverOrigin = () => "";

export function SiteChat() {
  const origin = useSyncExternalStore(subscribe, getOrigin, serverOrigin);
  if (!origin) return null;
  if (origin === site.url)
    return (
      <Script
        id="nileflow-website-widget"
        src="https://nileflow-five.vercel.app/widget/nileflow.js?v=715a80f"
        data-widget-key="9f505426-fe5e-4165-b2f8-50a2beba96b6"
        async
      />
    );
  return (
    <a
      className="floating-chat"
      href={"https://wa.me/" + whatsappNumber}
      title="Message us on WhatsApp"
      aria-label="Message us on WhatsApp"
    >
      <WhatsApp />
    </a>
  );
}
