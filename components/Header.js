"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/config";
import { useRequest } from "./RequestProvider";
import Icon from "./Icon";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { openRequest } = useRequest();
  const pathname = usePathname();

  // Transparent over the hero, solid white once the page is scrolled (or the mobile menu is open).
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname]);

  const solid = scrolled || open;

  return (
    <header className={`header ${solid ? "is-solid" : "is-top"}`}>
      <div className="wrap header-row">
        <Link href="/" className="brand" onClick={() => setOpen(false)} aria-label={`${SITE.name} home`}>
          <Image src="/logo.jpg" alt="" width={52} height={52} priority className="brand-logo" />
          <span className="brand-text">
            <strong>Times Travels</strong>
            <small>Austin, Texas</small>
          </span>
        </Link>

        <nav className={`nav ${open ? "is-open" : ""}`} aria-label="Main">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)} aria-current={pathname === item.href ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
          {SITE.phoneTel && (
            <a className="nav-phone" href={`tel:${SITE.phoneTel}`}>
              <Icon name="phone" size={16} /> {SITE.phoneDisplay}
            </a>
          )}
          <button
            type="button"
            className="btn btn-primary nav-cta"
            onClick={() => {
              setOpen(false);
              openRequest({ title: "I would like a quote", lines: [] });
            }}
          >
            Get a quote
          </button>
        </nav>

        <button className="menu-btn" type="button" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((v) => !v)}>
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
