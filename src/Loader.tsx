import { useEffect, useRef, useState } from "react";
import { Barbell } from "./Barbell";
import { PLACE } from "./site";

const KEY = "fitakhada-intro";
/** Total length, and the moments the count goes up (they match HITS in loader3d.ts). */
const SECONDS = 4;
const STEPS = [600, 1150, 1700, 2250];

/** Phones get the flat barbell, so they never download Three.js. */
const onPhone = () => !matchMedia("(min-width: 760px)").matches;

/** Show the intro once per visit, and not with reduced motion. Wide screens also need WebGL2. `?intro` forces it. */
function wantsIntro() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    if (!onPhone() && !document.createElement("canvas").getContext("webgl2")) return false;
    if (new URLSearchParams(location.search).has("intro")) return true;
    return !sessionStorage.getItem(KEY);
  } catch {
    return false;
  }
}

/** A full-screen intro: plates slam onto a barbell, the weight counts up, the bar is lifted and the page shows. */
export default function Loader() {
  const [open, setOpen] = useState(wantsIntro);
  const [flat] = useState(onPhone);
  const [kg, setKg] = useState(20);
  const host = useRef<HTMLDivElement>(null);

  const close = () => {
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* private mode: the intro will just show again */
    }
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    html.classList.add("intro");
    let gone = false;
    let stop = () => {};
    let timers: number[] = [];
    // The clock starts when there is something to see.
    const run = () => {
      timers = STEPS.map((ms, i) => window.setTimeout(() => setKg(40 + i * 20), ms));
      timers.push(window.setTimeout(close, SECONDS * 1000));
    };
    if (flat) run();
    else
      import("./loader3d")
        .then(({ startLoader }) => {
          if (gone || !host.current) return;
          stop = startLoader(host.current);
          run();
        })
        .catch(close);
    return () => {
      gone = true;
      timers.forEach(clearTimeout);
      stop();
      html.classList.remove("intro");
    };
  }, [open]);

  if (!open) return null;
  return (
    <div className="intro-screen fixed inset-0 z-[100] text-ink" role="status" aria-label={`Loading ${PLACE.name}`}>
      <div ref={host} className={`absolute inset-0 grid place-items-center overflow-hidden ${flat ? "intro-flat" : ""}`} aria-hidden>
        {flat && <Barbell className="intro-bar" />}
      </div>
      <p className="pointer-events-none absolute inset-x-0 top-[16%] text-center font-display text-6xl font-bold uppercase sm:text-8xl" aria-hidden>
        {PLACE.name}
      </p>
      <p className="pointer-events-none absolute inset-x-0 bottom-[max(3rem,env(safe-area-inset-bottom))] text-center font-display text-7xl font-bold tabular-nums text-volt sm:text-8xl" aria-hidden>
        <span key={kg} className="intro-kg">{kg}</span>
        <span className="ml-2 text-3xl text-ink">kg</span>
      </p>
      <button type="button" onClick={close} className="btn absolute right-4 top-4">Skip</button>
    </div>
  );
}
