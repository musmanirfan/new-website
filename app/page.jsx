import { Hero, Manifesto, SelectedWork, Automation, Services, About, Faq } from "@/components/Home";
import JsonLd from "@/components/JsonLd";
import { services, faq } from "@/components/data";
import { SITE_URL } from "@/components/config";

const person = { "@id": `${SITE_URL}/#person` };
const graph = [
  { "@type": "ProfilePage", "@id": `${SITE_URL}/#profile`, url: SITE_URL, name: "Muhammad Usman", mainEntity: person },
  ...services.map((s) => ({
    "@type": "Service",
    name: s.title,
    description: s.desc,
    provider: person,
    areaServed: "Worldwide",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: s.title,
      itemListElement: s.items.filter((i) => !i.includes("learning")).map((i) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: i } })),
    },
  })),
  {
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
];

export default function Page() {
  return (
    <main>
      <JsonLd graph={graph} />
      <Hero />
      <Manifesto />
      <SelectedWork />
      <Automation />
      <Services />
      <About />
      <Faq />
    </main>
  );
}
