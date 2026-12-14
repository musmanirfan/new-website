import { SITE_URL } from "@/components/config";
import { site, services, experience, faq, socials } from "@/components/data";
import { work } from "@/components/work";

export const dynamic = "force-static";

// https://llmstxt.org: a short plain-text guide to the site for AI assistants
export function GET() {
  const text = `# ${site.fullName}

> ${faq[0].a}

- Location: ${site.city} (works remotely)
- Email: ${site.email}
- Website: ${SITE_URL}
${socials.map((s) => `- ${s.name}: ${s.url}`).join("\n")}

## Services

${services.map((s) => `- ${s.title}: ${s.desc} Includes: ${s.items.join(", ")}.`).join("\n")}

## Experience

${experience.map((e) => `- ${e.role}, ${e.company} (${e.date.replace("—", "to")})`).join("\n")}

## Projects

${work.map((p) => `- [${p.title}](${SITE_URL}/work/${p.slug}): ${p.summary} Built with ${p.stack.join(", ")}.`).join("\n")}

## Questions

${faq.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
