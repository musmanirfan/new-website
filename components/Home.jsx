import Link from "next/link";
import { site, services, about, experience, faq } from "./data";
import { work, featured, automation, getWork } from "./work";
import { Reveal, Arrow, Icon, Mock } from "./ui";
import WorkCard from "./WorkCard";
import SectionHead from "./SectionHead";
export { default as Hero } from "./Hero";
export { default as Manifesto } from "./Manifesto";

export function SelectedWork() {
  const list = featured.map(getWork);
  return (
    <section className="sec" id="work" aria-labelledby="work-h">
      <div className="container">
        <SectionHead id="work-h" index="01" label="Selected work" title="Websites I've built" lead="Recent sites, from the first design to launch day." link={<Link href="/work" className="link-arrow">All projects ({work.length}) <Arrow size={16} /></Link>} />
        <div className="work-grid">
          {list.map((p, i) => (
            <Reveal key={p.slug} delay={0.05 * (i % 2)} y={40}><WorkCard p={p} /></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Automation() {
  const list = automation.map(getWork);
  return (
    <section className="sec sec-alt" aria-labelledby="auto-h">
      <div className="container">
        <SectionHead id="auto-h" index="02" label="AI & automation" title="Systems that do the follow-up" lead="CRM pipelines, n8n workflows and AI agents that reply, book and follow up." link={<Link href="/work?filter=ai" className="link-arrow">See all <Arrow size={16} /></Link>} />
        <div className="auto-grid">
          {list.map((p, i) => (
            <Reveal key={p.slug} delay={0.05 * i} y={30}>
              <Link href={`/work/${p.slug}`} className="acard">
                <div className="acard-img"><Mock src={p.cover} alt={`${p.title} mockup`} sizes="(min-width: 760px) 600px, 92vw" /></div>
                <div className="acard-body">
                  <p className="acard-type">{p.type}</p>
                  <h3>{p.title}</h3>
                  <p>{p.summary}</p>
                  <span className="link-arrow">Case study <Arrow size={15} /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section className="sec" id="services" aria-labelledby="svc-h">
      <div className="container">
        <SectionHead id="svc-h" index="03" label="Services" title="What I can do for you" lead="Websites, CRM automation and AI agents, built to work together." />
        <div className="svc-grid">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={0.06 * i} y={30} className="svc">
              <span className="svc-no">{s.no}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <ul>{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="sec" id="about" aria-labelledby="about-h">
      <div className="container">
        <SectionHead id="about-h" index="04" label="About me" title="I build the website, then the system behind it." />
        <div className="about sec-body">
          <Reveal>
            <p className="about-text">{about.text}</p>
            <p className="about-text muted">{about.more}</p>
            <div className="about-cta">
              <a href={site.cv} download className="btn btn-ink"><Icon name="Download" size={16} /> Download CV</a>
              <a href="https://www.linkedin.com/in/musmanirfan/" target="_blank" rel="noopener noreferrer" className="btn btn-line"><Icon name="LinkedIn" size={15} /> LinkedIn</a>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="xp" aria-label="Experience">
              {experience.map((x) => (
                <li key={x.company}>
                  <span className={`xp-logo ${x.wide ? "is-wide" : ""} ${x.full ? "is-full" : ""}`} aria-hidden>
                    {x.logo ? <img src={x.logo} alt="" width="40" height="40" loading="lazy" /> : <span>{x.company.split(/[\s-]+/).map((w) => w[0]).join("").slice(0, 3)}</span>}
                  </span>
                  <b>{x.company}</b>
                  <span>{x.role}</span>
                  <time>{x.date}</time>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="sec sec-alt" id="faq" aria-labelledby="faq-h">
      <div className="container">
        <SectionHead id="faq-h" index="05" label="Questions" title="Good to know before we start" />
        <Reveal className="faq-list sec-body">
          {faq.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary><h3>{f.q}</h3></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
