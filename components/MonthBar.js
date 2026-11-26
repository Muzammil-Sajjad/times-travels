import { MONTHS } from "@/lib/helpers";

const LABEL = ["Avoid", "Fair", "Good", "Best"];

export default function MonthBar({ scores }) {
  return (
    <div className="months" role="img" aria-label={`Best months to visit: ${MONTHS.filter((_, i) => scores[i] === 3).join(", ")}`}>
      {scores.map((s, i) => (
        <div key={i} className="month">
          <div className={`month-bar m${s}`} style={{ height: `${28 + s * 24}px` }} title={`${MONTHS[i]}: ${LABEL[s]}`} />
          <span>{MONTHS[i]}</span>
        </div>
      ))}
    </div>
  );
}
