"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, site } from "./data";
import { Arrow } from "./ui";

// "U" drawn as a workflow path that ends in a live node
export function LogoMark({ size = 36 }) {
  return (
    <svg className="logo-mark" width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect width="40" height="40" rx="12" fill="#0b1020" />
      <path d="M12 11v9.5a8 8 0 0 0 16 0V20" fill="none" stroke="#fff" strokeWidth="4.6" strokeLinecap="round" />
      <circle cx="28" cy="11.6" r="3.4" fill="#2fe56f" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label={`${site.fullName}, home`}>
      <LogoMark />
      <span className="logo-word">{site.brand}</span>
    </Link>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const [onHero, setOnHero] = useState(path === "/");

  // keep the page still behind the open mobile menu
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    open ? window.__lenis?.stop() : window.__lenis?.start();
    const esc = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", esc);
    };
  }, [open]);

  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 10);
      // the home hero is dark: keep the header light-on-dark until it has scrolled past
      setOnHero(path === "/" && window.scrollY < window.innerHeight - 80);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [path]);

  return (
    <header className={`header ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""} ${onHero && !open ? "is-dark" : ""}`}>
      <div className="container header-in">
        <Logo />
        <nav className="header-nav" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.label} href={n.href}>{n.label}</Link>
          ))}
        </nav>
        <Link href="/#contact" className="btn btn-ink btn-sm header-cta">
          Let's talk <Arrow size={16} />
        </Link>
        <button className="menu-btn" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <span /><span />
        </button>
      </div>
      <nav className="mobile-nav" aria-label="Mobile" hidden={!open}>
        {nav.map((n) => (
          <Link key={n.label} href={n.href} onClick={() => setOpen(false)}>{n.label}</Link>
        ))}
        <Link href="/#contact" className="btn btn-ink" onClick={() => setOpen(false)}>Let's talk <Arrow size={16} /></Link>
      </nav>
    </header>
  );
}
