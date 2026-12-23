"use client";

import { useState } from "react";
import { SITE } from "@/lib/config";
import { waLink, GENERAL } from "@/lib/whatsapp";
import { useRequest } from "./RequestProvider";
import Icon from "./Icon";

export default function ContactDock() {
  const [open, setOpen] = useState(false);
  const { openRequest } = useRequest();

  return (
    <div className="dock">
      {open && (
        <ul className="dock-menu" id="dock-menu">
          {SITE.phoneTel && (
            <li>
              <a href={`tel:${SITE.phoneTel}`}><Icon name="phone" size={18} /> Call us</a>
            </li>
          )}
          <li>
            <a href={waLink(GENERAL)} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={18} /> Chat</a>
          </li>
          <li>
            <a href={`mailto:${SITE.email}`}><Icon name="mail" size={18} /> Email</a>
          </li>
          <li>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openRequest({ title: "I would like a quote", lines: [] });
              }}
            >
              <Icon name="plane" size={18} /> Get a quote
            </button>
          </li>
        </ul>
      )}
      <button
        type="button"
        className="dock-btn"
        aria-expanded={open}
        aria-controls="dock-menu"
        onClick={() => setOpen((v) => !v)}
      >
        <Icon name={open ? "close" : "chat"} size={22} />
        <span>{open ? "Close" : "Contact"}</span>
      </button>
    </div>
  );
}
