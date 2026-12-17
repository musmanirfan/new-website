import WorkGrid from "@/components/WorkGrid";
import { Reveal } from "@/components/ui";
import JsonLd from "@/components/JsonLd";
import { work } from "@/components/work";
import { SITE_URL } from "@/components/config";
import SectionHead from "@/components/SectionHead";

const title = "Projects & Case Studies";
const description =
  "Websites, online stores and AI automation projects by Muhammad Usman, built with WordPress, Shopify, Webflow, GoHighLevel, n8n and AI agents.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/work" },
  openGraph: { type: "website", url: "/work", siteName: "Muhammad Usman", title: `${title} | Muhammad Usman`, description, images: ["/opengraph-image.png"] },
  twitter: { card: "summary_large_image", title: `${title} | Muhammad Usman`, description, images: ["/opengraph-image.png"] },
};

const graph = [
  {
    "@type": "CollectionPage",
    url: `${SITE_URL}/work`,
    name: title,
    description,
    author: { "@id": `${SITE_URL}/#person` },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: work.length,
      itemListElement: work.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.title, url: `${SITE_URL}/work/${p.slug}` })),
    },
  },
];

export default function WorkPage() {
  return (
    <main className="page">
      <JsonLd graph={graph} />
      <section className="sec page-top">
        <div className="container">
          <SectionHead as="h1" label="Portfolio" title="Projects & case studies" lead="Websites, online stores and the automation behind them. Open any project to read what the business needed and how I built it." />
          <WorkGrid />
        </div>
      </section>
    </main>
  );
}
