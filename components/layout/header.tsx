"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useRef, useState } from "react";
import { BrandMark } from "@/components/ui/brand-mark";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const navigation = [
  ["Home", "/#home"],
  ["Services", "/#services"],
  ["Products", "/#products"],
  ["Portfolio", "/projects"],
  ["Academy", "/#academy"],
  ["Insights", "/insights"],
  ["About", "/#about"],
  ["Contact", "/#contact"],
];

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header
      className="corporate-header"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="corp-wrap corporate-nav">
        <Link
          href="/#home"
          className="corp-brand"
          aria-label="Nile AI Solutions home"
          onClick={() => setOpen(false)}
        >
          <BrandMark className="corp-mark" />
          <span>
            Nile AI<small>Solutions</small>
          </span>
        </Link>
        <nav aria-label="Main navigation" className="corp-links">
          {navigation.map(([name, href]) => (
            <Link key={name} href={href}>
              {name}
            </Link>
          ))}
        </nav>
        <div className="corp-controls">
          <ThemeToggle />
          <Link
            href="/#quotation"
            className="corp-button primary header-quote"
            onClick={() => setOpen(false)}
          >
            Get a quotation <ArrowUpRight size={15} />
          </Link>
          <button
            ref={toggle}
            className="corp-menu-toggle"
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className="corp-mobile"
        hidden={!open}
      >
        {navigation.map(([name, href]) => (
          <Link key={name} href={href} onClick={() => setOpen(false)}>
            {name}
            <ArrowUpRight size={15} />
          </Link>
        ))}
      </nav>
    </header>
  );
}
