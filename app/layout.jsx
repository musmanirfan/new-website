import localFont from "next/font/local";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import SocialRail from "@/components/SocialRail";
import JsonLd from "@/components/JsonLd";
import { site, socials } from "@/components/data";
import { SITE_URL } from "@/components/config";

// Fonts are served from the site itself: faster on phones and no outside requests
// Body text: Poppins. Headings use Helvetica (system font, see globals.css). Small labels: Fragment Mono.
const poppins = localFont({
  src: [
    { path: "./fonts/poppins-400.woff2", weight: "400" },
    { path: "./fonts/poppins-500.woff2", weight: "500" },
    { path: "./fonts/poppins-600.woff2", weight: "600" },
    { path: "./fonts/poppins-700.woff2", weight: "700" },
  ],
  variable: "--font-poppins",
  display: "swap",
});
const mono = localFont({ src: "./fonts/fragment-mono.woff2", weight: "400", variable: "--font-mono", display: "swap" });

const title = "Muhammad Usman | AI Automation & WordPress Developer Karachi";
const description =
  "AI Automation and CMS Developer in Karachi, Pakistan. I build WordPress, Shopify and Webflow websites, GoHighLevel CRM systems, n8n workflows and AI calling agents.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s | Muhammad Usman" },
  description,
  applicationName: "Muhammad Usman Portfolio",
  authors: [{ name: site.fullName, url: SITE_URL }],
  creator: site.fullName,
  keywords: [
    "Muhammad Usman",
    "Muhammad Usman developer",
    "Muhammad Usman Karachi",
    "musmanirfan",
    "AI automation developer",
    "AI automation expert Pakistan",
    "n8n developer",
    "GoHighLevel developer",
    "GoHighLevel automation",
    "CRM automation",
    "AI agents developer",
    "AI calling agent developer",
    "AI voice agent developer",
    "Vapi developer",
    "ElevenLabs voice agent",
    "WordPress developer Karachi",
    "Shopify developer",
    "Webflow developer",
    "Wix developer",
    "website developer Pakistan",
    "SEO-friendly website",
    "Next.js developer",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: SITE_URL,
    siteName: "Muhammad Usman",
    title,
    description,
    locale: "en_US",
    firstName: "Muhammad",
    lastName: "Usman",
    username: "musmanirfan",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-video-preview": -1, "max-snippet": -1 } },
  category: "technology",
};

export const viewport = {
  themeColor: "#f5f5f1",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

// Structured data so Google can connect the name, the job and the social profiles (LinkedIn, GitHub...)
const graph = [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: site.fullName,
      alternateName: ["Usman", "musmanirfan"],
      url: SITE_URL,
      image: `${SITE_URL}/opengraph-image.png`,
      jobTitle: "AI Automation & CMS Developer",
      description: "Muhammad Usman is an AI Automation and CMS Developer in Karachi, Pakistan. Usman builds websites on WordPress, Shopify, Webflow, Wix and Squarespace, and the GoHighLevel, n8n, AI calling and AI agent systems behind them.",
      email: `mailto:${site.email}`,
      telephone: "+923352309390",
      address: { "@type": "PostalAddress", addressLocality: "Karachi", addressRegion: "Sindh", addressCountry: "PK" },
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "Federal Urdu University of Arts, Science & Technology (FUUAST)" },
        { "@type": "EducationalOrganization", name: "Saylani Mass IT Training (SMIT)" },
      ],
      worksFor: { "@type": "Organization", name: "StepTech" },
      knowsAbout: ["AI automation", "n8n", "GoHighLevel", "CRM automation", "AI agents", "AI calling agents", "Vapi", "ElevenLabs", "Prompt engineering", "Webhooks", "REST APIs", "WordPress", "WooCommerce", "Shopify", "Webflow", "Wix", "Squarespace", "React.js", "Next.js", "JavaScript", "TypeScript"],
      sameAs: socials.filter((s) => !s.url.includes("wa.me")).map((s) => s.url),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Muhammad Usman | AI Automation Developer",
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
];

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <JsonLd graph={graph} />
      </head>
      <body suppressHydrationWarning>
        <SmoothScroll>
          <a href="#main" className="skip">Skip to content</a>
          <Header />
          <SocialRail />
          <div id="main">{children}</div>
          <Contact />
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
