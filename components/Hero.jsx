"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Scramble, SplitWords } from "./ui";

// Real project mockups fade one into the next behind the hero text
const SLIDES = ["heliotec", "macaw-post-production", "hustle-fundraise", "360-hip", "koma", "degachi"];
// Short screen recordings of my own work (no client data in these)
const REEL = ["figma", "n8n", "arya", "dannari"].map((n) => ({ src: `/videos/${n}-short.mp4`, poster: `/videos/${n}-short.jpg` }));
const REEL_TAGS = ["FIGMA TO WORDPRESS AGENTS", "N8N AI WORKFLOWS", "ARYA WEBSITE", "DANNARI WEBSITE"];

const ease = [0.22, 1, 0.36, 1];

function Clock() {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit" });
    const on = () => setTime(fmt.format(new Date()));
    on();
    const t = setInterval(on, 15000);
    return () => clearInterval(t);
  }, []);
  return <span suppressHydrationWarning>{time}</span>;
}

function Count({ to, delay = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf;
    const start = performance.now() + delay * 1000;
    const tick = (now) => {
      const t = Math.min(1, Math.max(0, (now - start) / 1400));
      el.textContent = Math.round(to * (1 - Math.pow(1 - t, 3)));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    el.textContent = "0";
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, delay]);
  return <span ref={ref}>{to}</span>;
}

function Showreel() {
  const [i, setI] = useState(0);
  const [on, setOn] = useState(false);
  const ref = useRef(null);
  // start after the intro so the page loads first
  useEffect(() => {
    const t = setTimeout(() => setOn(true), 2200);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    const v = ref.current;
    if (!v || !on) return;
    v.muted = true;
    v.play().catch(() => {});
  }, [i, on]);
  const next = () => setI((n) => (n + 1) % REEL.length);
  return (
    <motion.div className="reel" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 1.5 }}>
      <div className="reel-top">
        <Scramble text="SHOWREEL" delay={1.6} />
        <motion.i initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.1, ease, delay: 1.7 }} />
        <span>\\2026</span>
      </div>
      <motion.div className="reel-frame" initial={{ clipPath: "inset(100% 0% 0% 0% round 10px)" }} animate={{ clipPath: "inset(0% 0% 0% 0% round 10px)" }} transition={{ duration: 1.2, ease, delay: 1.6 }}>
        <video
          key={i}
          ref={ref}
          src={on ? REEL[i].src : undefined}
          poster={REEL[i].poster}
          muted
          playsInline
          preload="none"
          onEnded={next}
          aria-label="Short clips of my projects"
        />
        <button className="reel-next" onClick={next} aria-label="Next clip">
          <span>{String(i + 1).padStart(2, "0")}</span>/{String(REEL.length).padStart(2, "0")} →
        </button>
      </motion.div>
      <p className="reel-tag"><span aria-hidden>↻</span> {REEL_TAGS[i]}</p>
    </motion.div>
  );
}

export default function Hero() {
  const [slide, setSlide] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), 5500);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="hero" id="top" aria-labelledby="hero-name">
      <div className="hero-bg" aria-hidden>
        <motion.div className="hero-bg-in" initial={{ scale: 1.25, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 2, ease }}>
          {SLIDES.map((s, i) => (
            <img
              key={s}
              className={i === slide ? "is-on" : ""}
              src={`/work/mockups/${s}-cover.webp`}
              srcSet={`/work/mockups/${s}-cover-sm.webp 760w, /work/mockups/${s}-cover.webp 1600w`}
              sizes="100vw"
              alt=""
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "auto"}
              decoding="async"
            />
          ))}
        </motion.div>
        <div className="hero-shade" />
        <div className="hero-dots" />
      </div>

      <div className="hero-grid">
        {["01", "02", "03"].map((n, i) => (
          <div className={`hero-mark m${i + 1}`} key={n} aria-hidden>
            <motion.i initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, ease, delay: 0.6 + i * 0.12 }} />
            <Scramble text={`// 00.${n}°`} delay={0.7 + i * 0.12} />
          </div>
        ))}

        <p className="hero-tag">
          <SplitWords text="Websites and AI automations that bring in customers" animateNow delay={0.8} stagger={0.05} />
          <motion.span className="hero-dot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}>.</motion.span>
        </p>

        <div className="hero-stat">
          <motion.b initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 1 }}>
            <Count to={50} delay={1} />+
          </motion.b>
          <Scramble as="p" text="WEBSITES BUILT AND LAUNCHED" delay={1.2} duration={900} />
        </div>

        <h1 className="hero-name" id="hero-name" aria-label="Muhammad Usman">
          <span className="hn-a" aria-hidden><SplitWords text="Muhammad" animateNow delay={1} duration={1.1} /></span>
          <span className="hn-b" aria-hidden><SplitWords text="\Usman" animateNow delay={1.12} duration={1.1} /></span>
        </h1>

        <div className="hero-copy">
          <Scramble as="p" text="AI AUTOMATION & CMS DEVELOPER." delay={1.3} duration={800} />
          <Scramble as="p" text="I BUILD THE SITE, THEN THE SYSTEM THAT FOLLOWS UP." delay={1.45} duration={1000} />
          <motion.div className="hero-time" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.7, duration: 0.6 }}>
            <i aria-hidden />
            <span>MY TIME <Clock /></span>
            <span>UTC+5 KARACHI</span>
          </motion.div>
          <motion.div className="hero-cta" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 1.8 }}>
            <Link href="/#work" className="mbtn mbtn-accent"><Scramble text="SEE WORK" replayOnHover duration={400} /> <span aria-hidden>→</span></Link>
            <Link href="/#contact" className="mbtn mbtn-light"><Scramble text="LET'S CHAT" replayOnHover duration={400} /> <span aria-hidden>→</span></Link>
          </motion.div>
        </div>

        <Showreel />
      </div>
    </section>
  );
}
