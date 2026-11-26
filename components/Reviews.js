"use client";

import { useState } from "react";
import { REVIEWS } from "@/lib/config";
import Icon from "./Icon";

export default function Reviews() {
  const [i, setI] = useState(0);
  const r = REVIEWS[i];
  const go = (d) => setI((i + d + REVIEWS.length) % REVIEWS.length);

  return (
    <div className="reviews">
      <figure className="review" aria-live="polite">
        <blockquote>{r.text}</blockquote>
        <figcaption>
          <strong>{r.name}</strong>
          <span>{r.trip}</span>
        </figcaption>
      </figure>
      <div className="review-nav">
        <button type="button" onClick={() => go(-1)} aria-label="Previous review" className="round">
          <Icon name="arrow" size={18} className="flip" />
        </button>
        <span className="review-count">{i + 1} / {REVIEWS.length}</span>
        <button type="button" onClick={() => go(1)} aria-label="Next review" className="round">
          <Icon name="arrow" size={18} />
        </button>
      </div>
    </div>
  );
}
