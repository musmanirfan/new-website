import Link from "next/link";
import { notFound } from "next/navigation";
import { work, getWork } from "@/components/work";
import { Reveal, Arrow, Video, Mock } from "@/components/ui";
import WorkCard from "@/components/WorkCard";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/components/config";

export function generateStaticParams() {
  return work.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getWork(slug);
  if (!p) return {};
  const image = `${p.cover.replace("-cover", "-og")}.jpg`; // jpg, because LinkedIn often skips webp previews
  // keep both inside the length Google shows
  const fit = (max, options) => options.find((o) => o.length <= max) || options.at(-1);
  const title = fit(62, [`${p.title}, ${p.type} | Muhammad Usman`, `${p.title} Case Study | Muhammad Usman`, `${p.title} | Muhammad Usman`]);
  const description = fit(165, [`${p.summary} Built by Muhammad Usman with ${p.stack.join(", ")}.`, `${p.summary} Built by Muhammad Usman.`, p.summary]);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { type: "article", url: `/work/${p.slug}`, siteName: "Muhammad Usman", title: `${p.title} | Muhammad Usman`, description: p.summary, images: [{ url: image, width: 1200, height: 630, alt: `${p.title} mockup` }] },
    twitter: { card: "summary_large_image", title: `${p.title} | Muhammad Usman`, description: p.summary, images: [image] },
  };
}

export default async function CaseStudy({ params }) {
  const { slug } = await params;
  const p = getWork(slug);
  if (!p) notFound();

  const i = work.indexOf(p);
  const next = [1, 2, 3].map((n) => work[(i + n) % work.length]);
  const videos = p.videos || [];
  const media = p.media || [];
  const url = `${SITE_URL}/work/${p.slug}`;
  const graph = [
    {
      "@type": "CreativeWork",
      "@id": `${url}#project`,
      url,
      name: p.title,
      headline: `${p.title}: ${p.type}`,
      description: p.summary,
      image: [p.cover, ...media].map((m) => `${SITE_URL}${m}.webp`),
      keywords: [...p.stack, ...p.cat].join(", "),
      creator: { "@id": `${SITE_URL}/#person` },
      ...(p.url && { about: { "@type": "WebSite", name: p.title, url: p.url } }),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [["Home", SITE_URL], ["Projects", `${SITE_URL}/work`], [p.title, url]].map(([name, item], n) => ({ "@type": "ListItem", position: n + 1, name, item })),
    },
  ];

  return (
    <main className="page case">
      <JsonLd graph={graph} />
      <section className="container case-top">
        <Reveal>
          <Link href="/work" className="back"><Arrow rotate={-135} size={16} /> All projects</Link>
          <p className="eyebrow">{p.type}</p>
          <h1 className="h1">{p.title}</h1>
          <p className="page-lead">{p.summary}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <dl className="case-meta">
            <div><dt>Role</dt><dd>{p.cat.includes("AI & Automation") && !p.cat.includes("Websites") && !p.cat.includes("E-commerce") ? "Automation & AI" : "Development"}</dd></div>
            <div><dt>Built with</dt><dd>{p.stack.join(", ")}</dd></div>
            {p.agency && <div><dt>Delivered at</dt><dd>{p.agency}</dd></div>}
            {p.url && (
              <div>
                <dt>Live site</dt>
                <dd><a href={p.url} target="_blank" rel="noopener noreferrer" className="link-arrow">Visit website <Arrow size={14} /></a></dd>
              </div>
            )}
          </dl>
        </Reveal>
      </section>

      <section className="container">
        <Reveal className="case-hero" y={40}>
          <Mock className="case-hero-img" src={p.cover} alt={`${p.title} mockup`} sizes="(min-width: 1400px) 1240px, 94vw" eager />
        </Reveal>
      </section>

      {p.about && (
        <section className="container case-about">
          <Reveal>
            <h2>About the business</h2>
            <p>{p.about}</p>
          </Reveal>
        </section>
      )}

      {(p.challenge || p.solution) && (
        <section className="container case-text">
          {p.challenge && (
            <Reveal className="case-block">
              <h2>The challenge</h2>
              <p>{p.challenge}</p>
            </Reveal>
          )}
          {p.solution && (
            <Reveal className="case-block" delay={0.08}>
              <h2>The solution</h2>
              <p>{p.solution}</p>
            </Reveal>
          )}
          {p.features && (
            <Reveal className="case-block case-features" delay={0.12}>
              <h2>Key features</h2>
              <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
            </Reveal>
          )}
        </section>
      )}

      {videos.length > 0 && (
        <section className="container case-videos">
          {videos.map((v) => (
            <Reveal key={v.src} className="case-video" y={30}>
              <Video src={v.src} poster={v.poster} label={`${p.title} video`} />
            </Reveal>
          ))}
        </section>
      )}

      {media.length > 0 && (
        <section className="container case-gallery">
          {media.map((m, n) => {
            // pairs side by side; an odd last one takes the full width
            const full = media.length % 2 === 1 && n === media.length - 1;
            return (
              <Reveal key={m} className={full ? "case-img" : "case-img is-half"}>
                <Mock src={m} alt={`${p.title} design, view ${n + 1}`} sizes={full ? "(min-width: 1400px) 1240px, 94vw" : "(min-width: 760px) 48vw, 94vw"} />
              </Reveal>
            );
          })}
        </section>
      )}

      {p.note && <p className="container case-note">{p.note}</p>}

      <section className="sec">
        <div className="container">
          <div className="sec-head">
            <div>
              <p className="eyebrow">Next</p>
              <h2 className="h2">More projects</h2>
            </div>
            <Link href="/work" className="link-arrow">All projects <Arrow size={16} /></Link>
          </div>
          <div className="work-grid">
            {next.map((n) => <WorkCard key={n.slug} p={n} />)}
          </div>
        </div>
      </section>
    </main>
  );
}
