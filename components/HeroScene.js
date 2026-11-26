import Image from "next/image";
import { Burj, Eiffel, Mosque, Mountains, Towers, BigBen, Maldives, Badshahi } from "./Landmarks";
import HeroVideo from "./HeroVideo";
import { IMAGES } from "@/lib/config";

function At({ x, s, ground, children }) {
  return <g transform={`translate(${x} ${ground - 230 * s}) scale(${s})`}>{children}</g>;
}

// Full-width hero background. Uses a real photo if IMAGES.hero is set, otherwise a skyline of landmarks.
export default function HeroScene() {
  const hasVideo = IMAGES.heroVideo || IMAGES.heroVideoWebm;

  // Real photo (also the poster under a video), or the illustrated skyline below.
  if (IMAGES.hero || hasVideo) {
    return (
      <div className="hero-bg">
        {IMAGES.hero ? (
          <Image src={IMAGES.hero} alt="" fill priority sizes="100vw" style={{ objectFit: "cover" }} />
        ) : (
          <div className="hero-fallback" />
        )}
        {hasVideo && <HeroVideo mp4={IMAGES.heroVideo} webm={IMAGES.heroVideoWebm} poster={IMAGES.hero} />}
        <div className="hero-shade" />
      </div>
    );
  }
  const back = { c: "#2a5fae", a: "#7aa2dc" };
  const front = { c: "#06142b", a: "#f2b134" };
  return (
    <div className="hero-bg" aria-hidden="true">
      <svg viewBox="0 0 1600 800" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#06193a" />
            <stop offset=".45" stopColor="#0b4da2" />
            <stop offset=".85" stopColor="#f2a64a" />
            <stop offset="1" stopColor="#ffd98a" />
          </linearGradient>
          <radialGradient id="hero-sun" cx=".5" cy=".5" r=".5">
            <stop offset="0" stopColor="#fff3c4" stopOpacity="1" />
            <stop offset=".35" stopColor="#ffd98a" stopOpacity=".55" />
            <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1600" height="800" fill="url(#hero-sky)" />
        <circle cx="1130" cy="500" r="330" fill="url(#hero-sun)" />
        <circle cx="1130" cy="500" r="82" fill="#fff3c4" />
        <ellipse cx="300" cy="170" rx="190" ry="20" fill="#fff" opacity=".1" />
        <ellipse cx="420" cy="205" rx="120" ry="13" fill="#fff" opacity=".08" />
        <ellipse cx="1280" cy="140" rx="170" ry="18" fill="#fff" opacity=".1" />
        <g opacity=".6">
          <At x={110} s={1.0} ground={640}><Eiffel {...back} /></At>
          <At x={520} s={1.0} ground={640}><BigBen {...back} /></At>
          <At x={930} s={1.0} ground={640}><Mountains {...back} /></At>
          <At x={1240} s={1.0} ground={640}><Maldives {...back} /></At>
        </g>
        <At x={-70} s={1.25} ground={690}><Badshahi {...front} /></At>
        <At x={330} s={1.25} ground={690}><Mosque {...front} /></At>
        <At x={730} s={1.25} ground={690}><Burj {...front} /></At>
        <At x={1130} s={1.25} ground={690}><Towers {...front} /></At>
        <rect y="690" width="1600" height="120" fill="#06142b" />
      </svg>
      <div className="hero-shade" />
      <svg className="plane" viewBox="0 0 64 24" width="64" height="24" aria-hidden="true">
        <path d="M2 12 L24 9 L36 1 L40 1 L34 9 L52 8 L62 11 L52 14 L34 14 L40 22 L36 22 L24 15 Z" fill="#fff" />
      </svg>
    </div>
  );
}
