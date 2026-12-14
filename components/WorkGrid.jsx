"use client";
import { useEffect, useRef, useState } from "react";
import { work, categories } from "./work";
import WorkCard from "./WorkCard";

const STEP = 12;
const PARAMS = { ai: "AI & Automation", websites: "Websites", ecommerce: "E-commerce", healthcare: "Healthcare" };

export default function WorkGrid() {
  const [cat, setCat] = useState("All");
  const [shown, setShown] = useState(STEP);
  // /work?filter=ai opens a category directly
  useEffect(() => {
    const f = PARAMS[new URLSearchParams(window.location.search).get("filter")];
    if (f) setCat(f);
  }, []);
  // on phones the filters scroll sideways: keep the active one in view
  const row = useRef(null);
  useEffect(() => {
    const on = row.current?.querySelector(".is-on");
    if (on) row.current.scrollTo({ left: on.offsetLeft - row.current.offsetLeft - 20, behavior: "smooth" });
  }, [cat]);
  const pick = (c) => {
    setCat(c);
    setShown(STEP);
  };
  const list = cat === "All" ? work : work.filter((p) => p.cat.includes(cat));
  const left = list.length - shown;
  return (
    <>
      <div ref={row} className="filters" role="group" aria-label="Filter projects">
        {categories.map((c) => {
          const n = c === "All" ? work.length : work.filter((p) => p.cat.includes(c)).length;
          return (
            <button key={c} aria-pressed={cat === c} className={cat === c ? "is-on" : ""} onClick={() => pick(c)}>
              {c} <span>{n}</span>
            </button>
          );
        })}
      </div>
      <div className="work-grid">
        {list.slice(0, shown).map((p, i) => <WorkCard key={p.slug} p={p} priority={i < 3} />)}
      </div>
      {left > 0 && (
        <div className="more">
          <button className="btn btn-line" onClick={() => setShown((s) => s + STEP)}>
            Show {Math.min(STEP, left)} more projects
          </button>
        </div>
      )}
    </>
  );
}
