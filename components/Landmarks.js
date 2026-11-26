// Simple landmark silhouettes drawn in a 400 x 300 box with the ground line at y = 230.
// Used by DestinationArt and HeroScene. c = silhouette colour, a = accent colour.

export function Burj({ c, a }) {
  return (
    <g fill={c}>
      <path d="M200 30 L202 70 L206 120 L214 230 L186 230 L194 120 L198 70 Z" />
      <rect x="199" y="16" width="2" height="16" fill={a} />
      <rect x="104" y="140" width="26" height="90" />
      <rect x="134" y="165" width="20" height="65" />
      <rect x="248" y="120" width="28" height="110" />
      <rect x="280" y="170" width="22" height="60" />
      <rect x="62" y="190" width="30" height="40" />
      <rect x="320" y="185" width="30" height="45" />
    </g>
  );
}

export function Eiffel({ c, a }) {
  return (
    <g fill={c}>
      <path d="M200 24 L206 70 L218 130 L246 230 L222 230 L212 200 L188 200 L178 230 L154 230 L182 130 L194 70 Z" />
      <rect x="199" y="8" width="2" height="18" fill={a} />
      <rect x="176" y="128" width="48" height="5" fill={a} />
      <rect x="164" y="196" width="72" height="6" fill={a} />
      <path d="M188 200 Q200 170 212 200" fill="none" stroke={a} strokeWidth="2" />
      <rect x="60" y="195" width="60" height="35" />
      <rect x="290" y="185" width="70" height="45" />
      <path d="M60 195 L90 180 L120 195 Z" />
    </g>
  );
}

export function Mosque({ c, a }) {
  return (
    <g fill={c}>
      <path d="M110 230 A60 62 0 0 1 230 230 Z" />
      <rect x="169" y="150" width="2" height="18" fill={a} />
      <path d="M80 230 A30 32 0 0 1 140 230 Z" />
      <path d="M200 230 A30 32 0 0 1 260 230 Z" />
      <rect x="266" y="110" width="9" height="120" />
      <path d="M270.500 78 L279 110 L262 110 Z" />
      <rect x="60" y="130" width="9" height="100" />
      <path d="M64.500 100 L73 130 L56 130 Z" />
      <rect x="290" y="190" width="70" height="40" />
    </g>
  );
}

export function Mountains({ c, a }) {
  return (
    <g fill={c}>
      <path d="M0 230 L60 140 L110 190 L170 100 L240 200 L300 130 L350 190 L400 120 L400 230 Z" opacity=".55" />
      <path d="M0 230 L70 110 L110 160 L160 70 L230 190 L280 120 L330 175 L400 100 L400 230 Z" />
      <path d="M160 70 L142 100 L158 94 L168 108 L180 96 Z" fill={a} />
      <path d="M70 110 L56 134 L68 128 L78 138 L86 126 Z" fill={a} />
      <path d="M400 100 L384 124 L396 118 L400 120 Z" fill={a} />
    </g>
  );
}

export function Towers({ c, a }) {
  const tower = "M173 30 L176 60 L188 90 L188 230 L158 230 L158 90 L170 60 Z";
  return (
    <g fill={c}>
      <path d={tower} />
      <path d={tower} transform="translate(56 0)" />
      <rect x="188" y="130" width="26" height="6" fill={a} />
      <rect x="100" y="170" width="28" height="60" />
      <rect x="276" y="150" width="30" height="80" />
      <rect x="320" y="190" width="30" height="40" />
      <rect x="60" y="200" width="30" height="30" />
      <rect x="172" y="20" width="2" height="12" fill={a} />
      <rect x="228" y="20" width="2" height="12" fill={a} />
    </g>
  );
}

export function BigBen({ c, a }) {
  return (
    <g fill={c}>
      <rect x="178" y="80" width="34" height="150" />
      <path d="M195 28 L216 80 L174 80 Z" />
      <circle cx="195" cy="104" r="11" fill={a} />
      <rect x="215" y="190" width="120" height="40" />
      <rect x="240" y="170" width="6" height="20" />
      <rect x="290" y="165" width="6" height="25" />
      <rect x="320" y="175" width="6" height="15" />
      <circle cx="95" cy="168" r="52" fill="none" stroke={c} strokeWidth="3" />
      <circle cx="95" cy="168" r="4" />
      <path d="M95 116 V220 M43 168 H147 M58 131 L132 205 M132 131 L58 205" stroke={c} strokeWidth="1.500" fill="none" />
      <rect x="86" y="220" width="18" height="10" />
    </g>
  );
}

export function Maldives({ c, a }) {
  return (
    <g fill={c}>
      <ellipse cx="105" cy="232" rx="85" ry="12" />
      <path d="M105 232 Q112 190 132 156" stroke={c} strokeWidth="5" fill="none" />
      <path d="M132 156 Q112 146 92 160 M132 156 Q130 134 112 128 M132 156 Q150 138 168 148 M132 156 Q152 160 160 176" stroke={c} strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M70 232 Q74 205 86 188" stroke={c} strokeWidth="4" fill="none" />
      <path d="M86 188 Q72 182 60 192 M86 188 Q88 172 76 166 M86 188 Q100 178 110 186" stroke={c} strokeWidth="3" fill="none" strokeLinecap="round" />
      <rect x="205" y="224" width="190" height="3" />
      {[225, 280, 335].map((x) => (
        <g key={x}>
          <path d={`M${x - 4} 210 L${x + 20} 192 L${x + 44} 210 Z`} />
          <rect x={x} y="210" width="40" height="14" />
          <rect x={x + 16} y="214" width="8" height="10" fill={a} opacity=".8" />
          <path d={`M${x + 4} 224 V236 M${x + 36} 224 V236`} stroke={c} strokeWidth="2" />
        </g>
      ))}
    </g>
  );
}

export function Badshahi({ c, a }) {
  return (
    <g fill={c}>
      <rect x="105" y="190" width="190" height="40" />
      <path d="M170 190 A30 36 0 0 1 230 190 Z" />
      <path d="M118 190 A20 26 0 0 1 158 190 Z" />
      <path d="M242 190 A20 26 0 0 1 282 190 Z" />
      <rect x="199" y="150" width="2" height="8" fill={a} />
      <rect x="76" y="105" width="10" height="125" />
      <circle cx="81" cy="98" r="9" />
      <rect x="314" y="105" width="10" height="125" />
      <circle cx="319" cy="98" r="9" />
      <rect x="40" y="170" width="8" height="60" />
      <circle cx="44" cy="166" r="6" />
      <rect x="352" y="170" width="8" height="60" />
      <circle cx="356" cy="166" r="6" />
      <path d="M185 230 V212 A15 15 0 0 1 215 212 V230 Z" fill={a} />
    </g>
  );
}

export const LANDMARKS = {
  dubai: Burj,
  paris: Eiffel,
  istanbul: Mosque,
  mountains: Mountains,
  towers: Towers,
  london: BigBen,
  maldives: Maldives,
  lahore: Badshahi,
};
