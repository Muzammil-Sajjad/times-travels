import Link from "next/link";
import DestinationArt from "./DestinationArt";
import { bestMonths, BUDGET_LABEL } from "@/lib/helpers";

export default function DestinationCard({ dest }) {
  return (
    <Link href={`/destinations/${dest.slug}`} className="dcard">
      <div className="dcard-img">
        <DestinationArt dest={dest} />
        <span className="dcard-region">{dest.region}</span>
      </div>
      <div className="dcard-body">
        <h3>{dest.name}</h3>
        <p className="dcard-tag">{dest.tagline}</p>
        <dl className="dcard-meta">
          <div><dt>Best time</dt><dd>{bestMonths(dest.months)}</dd></div>
          <div><dt>Trip length</dt><dd>{dest.duration}</dd></div>
          <div><dt>Style</dt><dd>{BUDGET_LABEL[dest.budget]}</dd></div>
        </dl>
      </div>
    </Link>
  );
}
