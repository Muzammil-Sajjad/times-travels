
"use client";

import { useEffect, useRef, useState } from "react";


const airlines = [
  { name: "Emirates", logo: "/images/emirates.webp" },
  { name: "Saudia", logo: "/images/saudia.webp" },
  { name: "British Airways", logo: "/images/british-airways.webp" },
  { name: "Lufthansa", logo: "/images/lufthansa.png" },
  { name: "Air France", logo: "/images/air-france.png" },
  { name: "Turkish Airlines", logo: "/images/turkish-airlines.png" },
  { name: "Delta", logo: "/images/delta.png" },
  { name: "Qatar Airways", logo: "/images/qatar-airways.png" },
];

export default function AirlineLogoSlider() {
  const trackRef = useRef(null);
  const groupRef = useRef(null);

  const offsetRef = useRef(0);
  const widthRef = useRef(0);

  const draggingRef = useRef(false);
  const hoveringRef = useRef(false);

  const startXRef = useRef(0);
  const startOffsetRef = useRef(0);

  const [isDragging, setIsDragging] = useState(false);

  // Keep slider movement inside the duplicated logo width
  const normalizeOffset = (value) => {
    const width = widthRef.current;

    if (!width) return value;

    return ((value % width) + width) % width - width;
  };

  // Apply movement
  const updatePosition = () => {
    if (trackRef.current) {
      trackRef.current.style.transform =
        `translate3d(${offsetRef.current}px, 0, 0)`;
    }
  };

  // Measure logo group
  useEffect(() => {
    const measure = () => {
      if (groupRef.current) {
        widthRef.current = groupRef.current.offsetWidth;
      }
    };

    measure();

    const observer = new ResizeObserver(measure);

    if (groupRef.current) {
      observer.observe(groupRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Continuous automatic movement
  useEffect(() => {
    let animationFrame;
    let previousTime = 0;

    const speed = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 14; // Pixels per second (slow on purpose)

    const animate = (time) => {
      if (!previousTime) previousTime = time;

      const delta = Math.min((time - previousTime) / 1000, 0.05);
      previousTime = time;

      if (
        !hoveringRef.current &&
        !draggingRef.current &&
        widthRef.current > 0
      ) {
        offsetRef.current = normalizeOffset(
          offsetRef.current - speed * delta
        );

        updatePosition();
      }

      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, []);

  // Mouse / touch drag start
  const handlePointerDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;

    draggingRef.current = true;
    setIsDragging(true);

    startXRef.current = e.clientX;
    startOffsetRef.current = offsetRef.current;

    e.currentTarget.setPointerCapture(e.pointerId);
  };

  // Move logos with mouse or finger
  const handlePointerMove = (e) => {
    if (!draggingRef.current) return;

    const distance = e.clientX - startXRef.current;

    offsetRef.current = normalizeOffset(
      startOffsetRef.current + distance
    );

    updatePosition();
  };

  // Release drag
  const handlePointerUp = () => {
    draggingRef.current = false;
    setIsDragging(false);
  };

  return (
    <section
      className={`tt-airline-slider ${isDragging ? "is-dragging" : ""}`}
      aria-label="Airline partners"
      onPointerEnter={() => {
        hoveringRef.current = true;
      }}
      onPointerLeave={() => {
        hoveringRef.current = false;
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onLostPointerCapture={handlePointerUp}
    >
      <div className="tt-airline-track" ref={trackRef}>
        <div className="tt-airline-group" ref={groupRef}>
          {airlines.map((airline) => (
            <div className="tt-airline-logo" key={airline.name}>
              <img
                src={airline.logo}
                alt={airline.name}
                draggable="false"
              />
            </div>
          ))}
        </div>

        <div className="tt-airline-group" aria-hidden="true">
          {airlines.map((airline) => (
            <div className="tt-airline-logo" key={airline.name}>
              <img
                src={airline.logo}
                alt=""
                draggable="false"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
