import Icon from "./Icon";

export default function PageHead({ icon = "compass", title, lead, children }) {
  return (
    <section className="page-head">
      <div className="wrap page-head-grid">
        <div>
          <span className="page-head-icon"><Icon name={icon} size={26} /></span>
          <h1>{title}</h1>
          {lead && <p className="lead">{lead}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
