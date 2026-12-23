import { STATS } from "@/lib/config";

// Plain facts, no count-up animation.
export default function Stats() {
  return (
    <div className="stats">
      {STATS.map((s) => (
        <div key={s.label} className="stat">
          <strong>{s.value}</strong>
          <span>{s.label}</span>
        </div>
      ))}
    </div>
  );
}
