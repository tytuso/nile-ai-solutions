"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, Menu, X, ChevronDown } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { BrandMark } from "@/components/ui/brand-mark";
import { ThemeToggle } from "@/components/ui/theme-toggle";

type Item = { name: string; href: string };
const links = [
  ["Our work", "/projects"],
  ["Academy", "/#academy"],
  ["Insights", "/insights"],
  ["About", "/#about"],
  ["Contact", "/#contact"],
];

export function Header({
  services,
  products,
}: {
  services: Item[];
  products: Item[];
}) {
  const path = usePathname();
  const [open, setOpen] = useState("");
  const [mobile, setMobile] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  function close() {
    setOpen("");
    setMobile(false);
  }
  useEffect(() => {
    function outside(event: Event) {
      if (!header.current?.contains(event.target as Node)) close();
    }
    const media = window.matchMedia("(max-width: 1050px)");
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    media.addEventListener("change", close);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      media.removeEventListener("change", close);
    };
  }, []);
  return (
    <header
      ref={header}
      className="mast"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          if (open) {
            document.getElementById("trigger-" + open)?.focus();
            setOpen("");
          } else {
            setMobile(false);
            toggle.current?.focus();
          }
        }
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) close();
      }}
    >
      <div className="wrap mast-inner">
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
        <button
          ref={toggle}
          type="button"
          className="menu-toggle"
          aria-expanded={mobile}
          aria-controls="site-nav"
          aria-label={mobile ? "Close menu" : "Open menu"}
          onClick={() => {
            setOpen("");
            setMobile(!mobile);
          }}
        >
          {mobile ? <X /> : <Menu />}
        </button>
        <nav
          id="site-nav"
          aria-label="Main"
          className={mobile ? "expanded" : ""}
        >
          {Object.entries({ Services: services, Products: products }).map(
            ([label, items]) => (
              <div
                key={label}
                className="drop"
                onBlur={(e) => {
                  if (
                    !e.currentTarget.contains(e.relatedTarget) &&
                    open === label
                  )
                    setOpen("");
                }}
              >
                <button
                  type="button"
                  id={"trigger-" + label}
                  aria-controls={"list-" + label}
                  aria-expanded={open === label}
                  onClick={() => setOpen(open === label ? "" : label)}
                >
                  {label}
                  <ChevronDown size={14} />
                </button>
                <div
                  className="drop-panel"
                  id={"list-" + label}
                  hidden={open !== label}
                >
                  {items.map((it) => (
                    <Link key={it.href} href={it.href}>
                      {it.name}
                      <ArrowUpRight size={15} />
                    </Link>
                  ))}
                  <Link
                    href={
                      label === "Services" ? "/services" : "/projects#products"
                    }
                  >
                    All {label.toLowerCase()}
                    <ArrowRight size={17} />
                  </Link>
                </div>
              </div>
            ),
          )}
          {links.map(([label, href]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="mast-end">
          <ThemeToggle />
          <Link
            href={
              path === "/services" || path.startsWith("/services/")
                ? "#quotation"
                : "/#quotation"
            }
            className="btn ink"
          >
            Get a quote <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </header>
  );
}
