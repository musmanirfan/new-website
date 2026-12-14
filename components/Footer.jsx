import Link from "next/link";
import { nav, site, socials } from "./data";
import { SocialLinks } from "./ui";
import { Logo } from "./Header";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-in">
        <div className="footer-brand">
          <Logo />
          <p>{site.role} in {site.city}.</p>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          {nav.map((n) => <Link key={n.label} href={n.href}>{n.label}</Link>)}
          <Link href="/work">All projects</Link>
          <a href={site.cv} download>Download CV</a>
        </nav>
        <SocialLinks items={socials} size={16} />
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {site.fullName}</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
