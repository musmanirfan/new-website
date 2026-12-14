import Link from "next/link";
import { Arrow, Mock } from "./ui";

// Project card: a mockup of the site, its name and what it was built with.
export default function WorkCard({ p, priority = false }) {
  return (
    <Link href={`/work/${p.slug}`} className="wcard" aria-label={`${p.title}, ${p.type}. View case study`}>
      <div className="wcard-frame">
        <Mock src={p.cover} alt={`${p.title} mockup`} eager={priority} sizes="(min-width: 1100px) 600px, (min-width: 760px) 48vw, 92vw" />
      </div>
      <div className="wcard-meta">
        <div>
          <h3 className="wcard-title">{p.title}</h3>
          <p className="wcard-type">{p.type}</p>
        </div>
        <span className="wcard-go" aria-hidden><Arrow size={18} /></span>
      </div>
      <ul className="tags" aria-label="Built with">
        {p.stack.slice(0, 3).map((s) => <li key={s}>{s}</li>)}
      </ul>
    </Link>
  );
}
