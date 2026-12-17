// ─────────────────────────────────────────────────────────────
//  Site content. Projects live in work.js.
// ─────────────────────────────────────────────────────────────

export const site = {
  brand: "Usman",
  fullName: "Muhammad Usman",
  role: "AI Automation & CMS Developer",
  city: "Karachi, Pakistan",
  email: "usmanmala356@gmail.com",
  phone: "+92 335 2309 390",
  phoneHref: "tel:+923352309390",
  whatsapp: "https://wa.me/+923352309390",
  cv: "/cv.pdf",
};

export const nav = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export const stats = [
  { value: "50+", label: "Websites built" },
  { value: "18", label: "Live CRM workflows" },
  { value: "6", label: "Web platforms I work on" },
];

export const companies = ["StepTech", "Zaple", "Allied Health Media", "Tech-Zone 360", "Ignytes Digital"];

export const services = [
  {
    no: "01",
    title: "Websites",
    desc: "Fast, clean websites that are easy to update and built to turn visitors into enquiries.",
    items: ["WordPress (Elementor, Divi, WPBakery)", "Shopify & WooCommerce", "Webflow, Wix & Squarespace", "React.js & Next.js"],
  },
  {
    no: "02",
    title: "CRM & Automation",
    desc: "GoHighLevel and n8n systems that capture leads, reply instantly, book calls and follow up for you.",
    items: ["Lead capture & pipelines", "SMS & email follow-ups", "Missed-call text-back", "Webhooks & REST APIs"],
  },
  {
    no: "03",
    title: "AI Agents",
    desc: "Agents that talk on the phone, read, decide and act, so repetitive work gets done without someone watching it.",
    items: ["AI calling agents (Vapi & ElevenLabs)", "Claude Code agents", "n8n AI workflows & prompt engineering", "LangGraph (learning)"],
  },
];

export const about = {
  text: "I'm a web developer who moved into AI automation. I build the website, then the system behind it, so every enquiry gets a reply, every booking gets a reminder and nothing slips through the cracks.",
  more: "I treat each project like a product: it should work properly, look clean and keep working after I hand it over, with documentation the team can actually use.",
};

export const experience = [
  { company: "StepTech", role: "Full Stack & AI Automation Developer", date: "2026 — Now", logo: "/images/logos/steptech.png", full: true },
  { company: "Zaple", role: "CMS & Full-Stack Developer", date: "2025 — 2026", logo: "/images/logos/zaple.png" },
  { company: "Allied Health Media", role: "WordPress Developer (Remote)", date: "2025 — 2026", logo: "/images/logos/allied-health-media.png", full: true },
  { company: "Tech-Zone 360", role: "WordPress & Frontend Developer", date: "2024 — 2025", logo: "/images/logos/techzone.png" },
  { company: "Ignytes Digital", role: "WordPress & Frontend Intern", date: "2023 — 2024", logo: "/images/logos/ignytes.png", wide: true },
];

// Shown on the home page, in its FAQ structured data and in /llms.txt
export const faq = [
  {
    q: "Who is Muhammad Usman?",
    a: "Muhammad Usman is an AI Automation and CMS Developer in Karachi, Pakistan. Usman builds websites on WordPress, Shopify, Webflow, Wix and Squarespace, and the GoHighLevel, n8n, AI calling and AI agent systems that follow up with the leads those websites bring in.",
  },
  {
    q: "What does an AI automation developer do?",
    a: "An AI automation developer connects the tools a business already uses so repetitive work happens by itself. For example, a new enquiry gets a reply, is added to the CRM, is offered a call time and gets a reminder, without anyone copying details by hand.",
  },
  {
    q: "Which website platforms do you work with?",
    a: "WordPress (Elementor, Divi and WPBakery), WooCommerce, Shopify, Webflow, Wix and Squarespace. For custom builds I use React and Next.js.",
  },
  {
    q: "What can you automate with GoHighLevel and n8n?",
    a: "Lead capture, sales pipelines, SMS and email follow-ups, missed-call text-back, call booking, reminders and review requests. I can also connect other tools through webhooks and REST APIs.",
  },
  {
    q: "Do you build AI calling agents?",
    a: "Yes. I build AI calling agents with Vapi and ElevenLabs. Vapi runs the phone call and ElevenLabs gives the agent a natural voice. For a construction company, I built an agent that calls people after they fill in a website form, confirms their interest, location and meeting time, and asks for any missing details.",
  },
  {
    q: "Can you add automation to a website I already have?",
    a: "Yes. If your site has a form, a chat widget or a phone number, those enquiries can be sent into a CRM or an n8n workflow. The website does not have to be rebuilt first.",
  },
  {
    q: "Do you work with clients outside Pakistan?",
    a: "Yes. I work remotely, and my portfolio includes websites for businesses in the UK, the US and Germany.",
  },
  {
    q: "How do I start a project with you?",
    a: "Send a message through the contact form, by email or on WhatsApp with a few lines about what you need. I usually reply within a day.",
  },
];

export const socials = [
  { name: "LinkedIn", url: "https://www.linkedin.com/in/musmanirfan/" },
  { name: "GitHub", url: "https://github.com/musmanirfan" },
  { name: "WhatsApp", url: "https://wa.me/+923352309390" },
  { name: "Instagram", url: "https://www.instagram.com/musmanirfan1/" },
  { name: "Facebook", url: "https://www.facebook.com/musmanjs" },
];
