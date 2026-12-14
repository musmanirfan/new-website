// Site-wide settings (kept separate so any file can import them).
// Web3Forms access key. It is a public key by design (Web3Forms docs: safe to use in client-side code),
// so it is kept here as the default; NEXT_PUBLIC_WEB3FORMS_KEY in .env.local overrides it if you ever rotate it.
export const FORM_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "ddac257a-96fc-4e84-84ff-105ca156dcc5";

// Live domain of the portfolio (used for canonical URL, sitemap, Open Graph).
// On Vercel this follows the production domain by itself. NEXT_PUBLIC_SITE_URL overrides it on any host.
// Only use SITE_URL in server files: the Vercel variable is not sent to the browser.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || vercel || "https://usmanfolio.netlify.app").replace(/\/$/, "");
