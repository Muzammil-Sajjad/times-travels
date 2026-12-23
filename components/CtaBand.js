"use client";

import { SITE } from "@/lib/config";
import { waLink, GENERAL } from "@/lib/whatsapp";
import { useRequest } from "./RequestProvider";
import Icon from "./Icon";

export default function CtaBand() {
  const { openRequest } = useRequest();
  return (
    <section className="cta-band">
      <div className="wrap cta-inner">
        <div>
          <h2>Ready when you are</h2>
          <p>Send us your plans and we reply with options. No cost, no obligation.</p>
        </div>
        <div className="cta-actions">
          <button type="button" className="btn btn-gold btn-lg" onClick={() => openRequest({ title: "I would like a quote", lines: [] })}>
            Get a quote
          </button>
          {SITE.phoneTel && (
            <a className="btn btn-outline-light btn-lg" href={`tel:${SITE.phoneTel}`}>
              <Icon name="phone" size={18} /> Call us
            </a>
          )}
          <a className="btn btn-outline-light btn-lg" href={waLink(GENERAL)} target="_blank" rel="noopener noreferrer">
            <Icon name="chat" size={18} /> Chat
          </a>
        </div>
      </div>
    </section>
  );
}
