"use client";

import { useState } from "react";
import TripPanel from "./TripPanels";
import { useRequest } from "./RequestProvider";
import Icon from "./Icon";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function GeneralForm() {
  const { openRequest } = useRequest();
  const [f, setF] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});
  const upd = (k) => (e) => setF({ ...f, [k]: e.target.value });

  function submit(e) {
    e.preventDefault();
    const er = {};
    if (f.name.trim().length < 2) er.name = "Enter your name.";
    if (!EMAIL.test(f.email.trim())) er.email = "Enter a valid email address.";
    if (!f.message.trim()) er.message = "Write a short message.";
    setErrors(er);
    if (Object.keys(er).length) return;
    openRequest({
      title: "I have a question",
      lines: [`Message: ${f.message.trim()}`],
      contact: { name: f.name.trim(), email: f.email.trim(), phone: f.phone.trim() },
    });
  }

  return (
    <form className="gs-form gs-form-general" onSubmit={submit} noValidate>
      <div className="gs-row gs-row-3">
        <div className="gs-field">
          <label htmlFor="gf-name">Full name</label>
          <input id="gf-name" className={`gs-input ${errors.name ? "has-error" : ""}`} value={f.name} onChange={upd("name")} autoComplete="name" aria-invalid={!!errors.name} />
          {errors.name && <p className="gs-err" role="alert">{errors.name}</p>}
        </div>
        <div className="gs-field">
          <label htmlFor="gf-email">Email address</label>
          <input id="gf-email" type="email" className={`gs-input ${errors.email ? "has-error" : ""}`} value={f.email} onChange={upd("email")} autoComplete="email" aria-invalid={!!errors.email} />
          {errors.email && <p className="gs-err" role="alert">{errors.email}</p>}
        </div>
        <div className="gs-field">
          <label htmlFor="gf-phone">Phone (optional)</label>
          <input id="gf-phone" type="tel" className="gs-input" value={f.phone} onChange={upd("phone")} autoComplete="tel" />
        </div>
      </div>
      <div className="gs-field">
        <label htmlFor="gf-msg">Message</label>
        <textarea id="gf-msg" rows={5} className={`gs-input gs-area ${errors.message ? "has-error" : ""}`} value={f.message} onChange={upd("message")} placeholder="Tell us what you need" aria-invalid={!!errors.message} />
        {errors.message && <p className="gs-err" role="alert">{errors.message}</p>}
      </div>
      <div className="gs-foot gs-foot-end">
        <button type="submit" className="gs-cta">Continue <Icon name="arrow" size={20} /></button>
      </div>
    </form>
  );
}

// Used on inner pages: renders the same fields as the home search widget, on a light card.
// type: "flight" | "hotel" | "holiday" | "general"
export default function TripForm({ type = "flight", defaultTo = "" }) {
  return (
    <div className="gs gs-light">
      <div className="gs-panel">{type === "general" ? <GeneralForm /> : <TripPanel type={type} defaultTo={defaultTo} />}</div>
    </div>
  );
}
