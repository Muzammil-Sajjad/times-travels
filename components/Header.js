"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { NAV, SITE } from "@/lib/config";
import { useRequest } from "./RequestProvider";
import Icon from "./Icon";


export default function Header() {
  const [open, setOpen] = useState(false);
  const { openRequest } = useRequest();

  return (
    <header className="header">
      <div className="wrap header-row">
        <Link href="/" className="brand" onClick={() => setOpen(false)} aria-label={`${SITE.name} home`}>
          <Image src="/logo.jpg" alt="" width={52} height={52} priority className="brand-logo" />
          <span className="brand-text">
            <strong>Times Travels</strong>
            <small>Since {SITE.est}</small>
          </span>
        </Link>

        <nav className={`nav ${open ? "is-open" : ""}`} aria-label="Main">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <a className="nav-phone" href={`tel:${SITE.phoneTel}`}>
            <Icon name="phone" size={16} /> {SITE.phoneDisplay}
          </a>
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

        <button
          className="menu-btn"
          type="button"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
