
"use client";

import { REVIEWS } from "@/lib/config";

function ReviewCard({ review }) {
  const initials = review.name
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("");

  return (
    <article className="tt-review-card">
      <div className="tt-review-top">
        <div className="tt-stars" aria-label="5 out of 5 stars">
          ★★★★★
        </div>

        <span className="tt-review-date">
          {review.date}
        </span>

        <span className="tt-verified">
          <span>✓</span> Verified booking
        </span>
      </div>

      <p className="tt-review-text">
        {review.text}
      </p>

      <div className="tt-review-footer">
        <div
          className="tt-review-avatar"
          style={{
            backgroundColor: review.color || "#087b70",
          }}
        >
          {initials}
        </div>

        <div className="tt-review-author">
          <strong>
            {review.name}
            <span className="tt-review-check">✓</span>
          </strong>

          <span>{review.trip}</span>
        </div>
      </div>
    </article>
  );
}

function ReviewTrack({ reviews, direction }) {
  return (
    <div className={`tt-review-track ${direction}`}>
      {[0, 1].map((group) => (
        <div
          className="tt-review-group"
          key={group}
          aria-hidden={group === 1}
        >
          {reviews.map((review, index) => (
            <ReviewCard
              review={review}
              key={`${group}-${index}`}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export default function Reviews() {
  const firstRow = REVIEWS.slice(0, Math.ceil(REVIEWS.length / 2));
  const secondRow = REVIEWS.slice(Math.ceil(REVIEWS.length / 2));

  return (
    <section className="tt-reviews-section">

      <div className="tt-reviews-heading">
        {/* <h2>
          Making Every Journey Worth
          <span> Remembering</span>
        </h2>

        <p>
          Real words from travellers who booked their
          flights and holidays with us.
        </p>

        <div className="tt-rating-summary">
          <span className="tt-summary-stars">★★★★★</span>
          <strong>4.8 out of 5</strong>
          <span>from 1,200+ reviews</span>
        </div>

        <div className="tt-trust-info">
          <span>🛡 Reviews from verified bookings only</span>
          <span>✦ IATA & ATOL protected</span>
        </div> */}
      </div>

      <div className="tt-reviews-slider">

  <ReviewTrack
    reviews={firstRow}
    direction="tt-scroll-left"
  />

  <ReviewTrack
    reviews={secondRow}
    direction="tt-scroll-right"
  />

</div>
    </section>
  );
}
