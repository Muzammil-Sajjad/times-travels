import Image from "next/image";
import { LANDMARKS } from "./Landmarks";
import { IMAGES } from "@/lib/config";

const PALETTES = {
  dubai: { sky: ["#0b2a5c", "#f4a259"], sun: "#ffe3a3", c: "#0a1730", a: "#f2b134" },
  paris: { sky: ["#2b2f6b", "#f2a7a0"], sun: "#f6e7b0", c: "#0b0f1d", a: "#f2b134" },
  istanbul: { sky: ["#3a2a6d", "#f08a6b"], sun: "#ffd8a8", c: "#1a1233", a: "#f2b134" },
  mountains: { sky: ["#1c5aa8", "#cfe6f7"], sun: "#fff6d6", c: "#12365f", a: "#ffffff" },
  towers: { sky: ["#14193f", "#0b7a9e"], sun: "#ffe9b0", c: "#0b1330", a: "#f2b134" },
  london: { sky: ["#52657f", "#e1b98a"], sun: "#fff0cf", c: "#1e2635", a: "#f2b134" },
  maldives: { sky: ["#1aa6c9", "#ffe3a8"], sun: "#fff7d6", c: "#0d4b63", a: "#ffffff", ground: "#0e86a8" },
  lahore: { sky: ["#7a2b3a", "#f6b25e"], sun: "#ffe3a3", c: "#35121c", a: "#f2b134" },
};

// Shows a real photo when one is set in lib/config.js, otherwise an illustrated scene.
export default function DestinationArt({ dest, sizes = "(max-width: 700px) 100vw, 33vw" }) {
  const photo = IMAGES.destinations?.[dest.slug];
  if (photo) {
    return <Image src={photo} alt={`${dest.name}`} fill sizes={sizes} style={{ objectFit: "cover" }} />;
  }
  const p = PALETTES[dest.art] || PALETTES.dubai;
  const Landmark = LANDMARKS[dest.art] || LANDMARKS.dubai;
  const id = `sky-${dest.slug}`;
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`Illustration of ${dest.name}`} className="art">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.sky[0]} />
          <stop offset="1" stopColor={p.sky[1]} />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#${id})`} />
      <circle cx="300" cy="118" r="34" fill={p.sun} opacity=".9" />
      <ellipse cx="90" cy="70" rx="46" ry="9" fill="#fff" opacity=".14" />
      <ellipse cx="130" cy="82" rx="30" ry="6" fill="#fff" opacity=".1" />
      <Landmark c={p.c} a={p.a} />
      <rect y="230" width="400" height="70" fill={p.ground || p.c} />
      {p.ground && <rect y="230" width="400" height="3" fill="#fff" opacity=".35" />}
    </svg>
  );
}
