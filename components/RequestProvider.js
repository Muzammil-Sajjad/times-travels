"use client";

import { createContext, useCallback, useContext, useRef, useState } from "react";
import { SITE } from "@/lib/config";
import { waLink, mailLink, buildMessage } from "@/lib/whatsapp";
import Icon from "./Icon";

const Ctx = createContext({ openRequest: () => {} });
export const useRequest = () => useContext(Ctx);

// One shared "send your request" dialog. Every form and button on the site opens it,
// so visitors choose how to reach us (WhatsApp, email or phone) at the last step.
export default function RequestProvider({ children }) {
  const ref = useRef(null);
  const [req, setReq] = useState({ title: "", lines: [] });
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const [copied, setCopied] = useState(false);

  const openRequest = useCallback((r) => {
    setReq(r);
    if (r.contact) {
      setName(r.contact.name || "");
      setPhone(r.contact.phone || "");
      setEmail(r.contact.email || "");
    } else {
      setEmail("");
    }
    setErr("");
    setCopied(false);
    ref.current?.showModal();
  }, []);

  const message = () => buildMessage(req.title, req.lines, name.trim(), phone.trim(), email.trim());

  function send(kind) {
    if (!name.trim()) {
      setErr("Please enter your name so we know who to reply to.");
      return;
    }
    if (kind === "wa") window.open(waLink(message()), "_blank", "noopener,noreferrer");
    if (kind === "mail") window.location.href = mailLink(req.title, message());
    ref.current?.close();
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(message());
      setCopied(true);
    } catch {
      setErr("Copy is not available in this browser.");
    }
  }

  return (
    <Ctx.Provider value={{ openRequest }}>
      {children}
      <dialog
        ref={ref}
        className="req"
        aria-labelledby="req-title"
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close();
        }}
      >
        <div className="req-inner">
          <button type="button" className="req-close" aria-label="Close" onClick={() => ref.current?.close()}>
            <Icon name="close" size={20} />
          </button>
          <h2 id="req-title">Almost done</h2>
          <p className="req-sub">Check your request, then choose how you would like to send it.</p>

          <div className="req-summary">
            <strong>{req.title}</strong>
            {req.lines.length > 0 && (
              <ul>
                {req.lines.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            )}
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="req-name">Your name</label>
              <input id="req-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
            </div>
            <div className="field">
              <label htmlFor="req-phone">Phone (optional)</label>
              <input id="req-phone" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" inputMode="tel" />
            </div>
          </div>
          {err && <p className="err" role="alert">{err}</p>}

          <div className="req-actions">
            <button type="button" className="btn btn-primary btn-lg" onClick={() => send("wa")}>
              <Icon name="chat" size={20} /> Send by WhatsApp
            </button>
            <button type="button" className="btn btn-ghost btn-lg" onClick={() => send("mail")}>
              <Icon name="mail" size={20} /> Send by email
            </button>
          </div>
          <div className="req-links">
            <button type="button" className="text-btn" onClick={copy}>
              <Icon name={copied ? "check" : "copy"} size={16} /> {copied ? "Copied" : "Copy details"}
            </button>
            {SITE.phoneTel && (
              <a href={`tel:${SITE.phoneTel}`} className="text-btn">
                <Icon name="phone" size={16} /> Prefer to talk? {SITE.phoneDisplay}
              </a>
            )}
          </div>
        </div>
      </dialog>
    </Ctx.Provider>
  );
}
