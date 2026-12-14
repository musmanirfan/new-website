import { SITE_URL } from "@/components/config";
import { work } from "@/components/work";

export default function sitemap() {
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/work`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    ...work.map((p) => ({ url: `${SITE_URL}/work/${p.slug}`, lastModified: now, changeFrequency: "yearly", priority: 0.7 })),
    { url: `${SITE_URL}/cv.pdf`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
  ];
}
