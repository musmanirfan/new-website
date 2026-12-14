import Link from "next/link";
import { site, stats, companies, services, about, experience, faq } from "./data";
import { work, featured, automation, strip as stripList, getWork } from "./work";
import { Reveal, Arrow, Icon, Mock } from "./ui";
import WorkCard from "./WorkCard";

export function Hero() {
  const strip = stripList.map(getWork);
  return (
    <section className="hero" id="top">
      <div className="container">
        <Reveal className="hero-badge" y={16}>
          <span className="dot" aria-hidden /> Available for new projects
        </Reveal>
        <Reveal as="h1" className="hero-title" delay={0.15}>
          I build websites and AI automations that <em>bring in customers</em>
        </Reveal>
        <Reveal className="hero-foot" delay={0.25}>
          <p className="hero-sub">
            I'm Muhammad Usman, an {site.role} in Karachi. I build the site, then the system that follows up for you.
          </p>
          <div className="hero-cta">
            <Link href="/#work" className="btn btn-ink">View my work <Arrow size={16} /></Link>
            <Link href="/#contact" className="btn btn-line">Book a call</Link>
          </div>
        </Reveal>
      </div>
      <div className="strip" aria-hidden>
        <div className="strip-track">
          {[...strip, ...strip].map((p, i) => (
            <div className="strip-item" key={i}><Mock src={p.cover} alt="" sizes="360px" eager={i < 4} /></div>
          ))}
        </div>
      </div>
      <div className="container">
        <div className="hero-bottom">
          <ul className="stats">
            {stats.map((s) => (
              <li key={s.label}><b>{s.value}</b><span>{s.label}</span></li>
            ))}
          </ul>
          <div className="companies">
            <span>Worked with</span>
            <ul>{companies.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Head({ eyebrow, title, link, id }) {
  return (
    <div className="sec-head">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="h2" id={id}>{title}</h2>
      </div>
      {link}
    </div>
  );
}

export function SelectedWork() {
  const list = featured.map(getWork);
  return (
    <section className="sec" id="work" aria-labelledby="work-h">
      <div className="container">
        <Reveal><Head id="work-h" eyebrow="Selected work" title="Websites I've built" link={<Link href="/work" className="link-arrow">All projects ({work.length}) <Arrow size={16} /></Link>} /></Reveal>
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
        <Reveal><Head id="auto-h" eyebrow="AI & automation" title="Systems that do the follow-up" link={<Link href="/work?filter=ai" className="link-arrow">See all <Arrow size={16} /></Link>} /></Reveal>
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
        <Reveal><Head id="svc-h" eyebrow="Services" title="What I can do for you" /></Reveal>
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
      <div className="container about">
          <Reveal>
            <p className="eyebrow">About me</p>
            <h2 className="h2" id="about-h">I build the website, then the system behind it.</h2>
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
                  <b>{x.company}</b>
                  <span>{x.role}</span>
                  <time>{x.date}</time>
                </li>
              ))}
            </ul>
          </Reveal>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="sec sec-alt" id="faq" aria-labelledby="faq-h">
      <div className="container faq">
        <Reveal>
          <p className="eyebrow">Questions</p>
          <h2 className="h2" id="faq-h">Good to know before we start</h2>
        </Reveal>
        <Reveal delay={0.1} className="faq-list">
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
