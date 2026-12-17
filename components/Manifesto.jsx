"use client";
import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";

const LINES = [
  { text: "I listen" },
  { text: "I design" },
  { text: "I build", accent: true },
  { text: "systems that sell" },
];

// Bubbles drawn on a canvas: soft grey rings drifting up, some out of focus.
// Pre-drawn sprites keep it cheap, and it only runs while the section is on screen.
function Bubbles() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0, h = 0, raf = 0, running = false, last = 0;

    const sprite = (r, blur) => {
      const pad = blur * 3 + 4;
      const size = Math.ceil((r + pad) * 2);
      const c = document.createElement("canvas");
      c.width = c.height = size;
      const g = c.getContext("2d");
      if (blur) g.filter = `blur(${blur}px)`;
      const cx = size / 2;
      // faint body
      g.fillStyle = "rgba(30,30,30,0.05)";
      g.beginPath(); g.ellipse(cx, cx, r, r * 0.86, 0, 0, Math.PI * 2); g.fill();
      // dark rim
      g.lineWidth = Math.max(1.2, r * 0.16);
      g.strokeStyle = "rgba(25,25,25,0.78)";
      g.beginPath(); g.ellipse(cx, cx, r, r * 0.86, 0, 0, Math.PI * 2); g.stroke();
      // light catch
      g.lineWidth = Math.max(1, r * 0.08);
      g.strokeStyle = "rgba(255,255,255,0.9)";
      g.beginPath(); g.ellipse(cx, cx, r * 0.72, r * 0.6, 0, Math.PI * 1.1, Math.PI * 1.55); g.stroke();
      return c;
    };

    const rand = (a, b) => a + Math.random() * (b - a);
    let bubbles = [];
    const make = (y) => {
      const r = Math.pow(Math.random(), 2.2) * 26 + 2.5;
      const blur = r > 20 ? rand(4, 8) : r < 5 ? rand(0.5, 2.5) : Math.random() < 0.3 ? rand(2, 4) : 0;
      return { x: rand(0, w), y: y ?? rand(0, h), r, img: sprite(r, blur), vy: rand(10, 22) + r * 0.9, ph: rand(0, 6.28), amp: rand(4, 14) };
    };
    const resize = () => {
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(90, (w * h) / 16000));
      bubbles = Array.from({ length: n }, () => make());
    };
    const draw = (t) => {
      const dt = Math.min(0.05, (t - last) / 1000 || 0);
      last = t;
      ctx.clearRect(0, 0, w, h);
      for (const b of bubbles) {
        if (!reduce) b.y -= b.vy * dt;
        if (b.y < -60) Object.assign(b, make(h + 60));
        const x = b.x + Math.sin(t / 1400 + b.ph) * b.amp;
        ctx.drawImage(b.img, x - b.img.width / 2, b.y - b.img.height / 2);
      }
      if (running && !reduce) raf = requestAnimationFrame(draw);
    };
    resize();
    draw(0);
    const io = new IntersectionObserver(([e]) => {
      running = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (running && !reduce) { last = performance.now(); raf = requestAnimationFrame(draw); }
    });
    io.observe(canvas);
    window.addEventListener("resize", resize);
    return () => { io.disconnect(); cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} className="mf-canvas" aria-hidden />;
}

function Line({ line, i, progress }) {
  const n = LINES.length;
  const a = 0.04 + i * (0.72 / n);
  const b = a + 0.72 / n;
  // function transforms (not keyframe ranges) so motion never hands them to native scroll timelines,
  // which left the words stuck at opacity 0 together with the smooth scroller
  const k = (v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return 1 - Math.pow(1 - t, 3); };
  const y = useTransform(progress, (v) => `${(1 - k(v)) * 70}vh`);
  const scale = useTransform(progress, (v) => 1.65 - 0.65 * k(v));
  const opacity = useTransform(progress, (v) => Math.min(1, Math.max(0, (v - a) / 0.04)));
  return (
    <motion.span className={`mf-line ${line.accent ? "is-accent" : ""}`} style={{ y, scale, opacity }}>
      {line.text}
    </motion.span>
  );
}

export default function Manifesto() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  return (
    <section ref={ref} className={`mf ${reduce ? "is-static" : ""}`} aria-label="How I work: I listen, I design, I build systems that sell">
      <div className="mf-sticky">
        <Bubbles />
        <p className="mf-words" aria-hidden>
          {LINES.map((l, i) => (reduce ? <span key={i} className={`mf-line ${l.accent ? "is-accent" : ""}`}>{l.text}</span> : <Line key={i} line={l} i={i} progress={scrollYProgress} />))}
        </p>
      </div>
    </section>
  );
}
