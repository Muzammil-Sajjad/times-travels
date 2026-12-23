import { SITE, ADDRESS, COMPANY } from "@/lib/config";

// Shows only the details that are filled in lib/config.js, so nothing unverified is ever published.
export default function CompanyDetails() {
  const rows = [
    ["Legal name", COMPANY.legalName],
    ["Company type", COMPANY.entityType],
    ["State of formation", COMPANY.stateOfFormation],
    ["Formed", COMPANY.formationDate],
    [COMPANY.registrationAuthority ? `${COMPANY.registrationAuthority} file number` : "Registration number", COMPANY.registrationNumber],
    ...COMPANY.sellerOfTravel.filter((r) => r.number).map((r) => [`${r.state} Seller of Travel`, r.number]),
    ...COMPANY.accreditations.filter((a) => a.number).map((a) => [`${a.name} number`, a.number]),
    ["Office address", `${ADDRESS.line1}, ${ADDRESS.city}, ${ADDRESS.state} ${ADDRESS.zip}, ${ADDRESS.country}`],
    ["Email", SITE.email],
    ["Phone", SITE.phoneDisplay],
  ].filter(([, v]) => v);

  return (
    <dl className="company">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
