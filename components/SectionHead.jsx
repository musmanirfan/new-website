import { Scramble, SplitWords } from "./ui";

// Section heading used across the site:
// a thin rule with a green start, a mono label on the left, a large heading and an optional lead line.
export default function SectionHead({ label, title, lead, link, id, as: H = "h2", index }) {
  return (
    <div className="shead">
      <div className="shead-rule" aria-hidden><i /></div>
      <div className="shead-grid">
        <div className="shead-side">
          <Scramble text={label} className="shead-label" />
          {index && <span className="shead-no" aria-hidden>{index}</span>}
          <span className="shead-hatch" aria-hidden />
        </div>
        <div className="shead-main">
          <H className="shead-title" id={id} aria-label={title}>
            <SplitWords text={title} />
          </H>
          {lead && (
            <p className="shead-lead">
              <span className="shead-dash" aria-hidden />
              {lead}
            </p>
          )}
        </div>
        {link && <div className="shead-link">{link}</div>}
      </div>
    </div>
  );
}
