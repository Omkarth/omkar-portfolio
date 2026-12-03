import { useEffect, useRef, useState } from "react";
import { useProgress } from "@react-three/drei";
import { markEntered } from "./entered";

const WORDS = ["Security Engineer", "ML Engineer", "Full-Stack Developer", "Teaching Assistant", "LLM Builder"];
const mono = "'Space Mono', monospace";

// Splash screen: an outlined marquee behind a pill that shows real download
// progress of the avatar models, turns into an ENTER button, then expands to
// fill the screen. Shown once per browser session.
export default function Preloader() {
  const skip = (() => {
    try {
      if (sessionStorage.getItem("ot-entered")) return true;
    } catch {}
    return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  })();

  const { progress, active, total } = useProgress();
  const [shown, setShown] = useState(0);
  const [ready, setReady] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [gone, setGone] = useState(skip);
  const start = useRef(performance.now());
  const pillRef = useRef(null);

  useEffect(() => {
    if (skip) markEntered();
  }, [skip]);

  // Lock scrolling while the splash is up
  useEffect(() => {
    if (gone) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [gone]);

  // Ease the displayed number toward the real progress. A minimum time keeps
  // it from flashing on cached loads; a cap keeps a slow network from trapping
  // visitors behind the splash.
  useEffect(() => {
    if (gone) return;
    let raf;
    const tick = () => {
      const elapsed = performance.now() - start.current;
      const real = total > 0 ? progress : Math.min(100, elapsed / 15);
      const timeFloor = Math.min(100, (elapsed / 1400) * 100);
      const target = elapsed > 12000 ? 100 : Math.min(real, timeFloor);
      setShown((s) => {
        const next = s + (target - s) * 0.12;
        return target - next < 0.5 ? target : next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [progress, total, gone]);

  useEffect(() => {
    if (!ready && shown >= 100 && (!active || performance.now() - start.current > 12000)) {
      const t = setTimeout(() => setReady(true), 250);
      return () => clearTimeout(t);
    }
  }, [shown, active, ready]);

  const enter = () => {
    if (!ready || clicked) return;
    setClicked(true);
    try { sessionStorage.setItem("ot-entered", "1"); } catch {}
    setTimeout(markEntered, 450);
    setTimeout(() => setGone(true), 1200);
  };

  useEffect(() => {
    if (!ready || clicked) return;
    const onKey = (e) => { if (e.key === "Enter" || e.key === " ") enter(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const onMove = (e) => {
    const el = pillRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  if (gone) return null;

  return (
    <div className={`ot-pre ${clicked ? "ot-pre-out" : ""}`} role="dialog" aria-label="Loading">
      <div className="ot-pre-head">
        <span className="ot-pre-logo">OT.</span>
        <span style={{ fontFamily: mono, fontSize: 10, letterSpacing: "0.2em", color: "#8e96b0" }}>
          SYS.BOOT // {String(Math.floor(shown)).padStart(3, "0")}
        </span>
      </div>

      <div className="ot-pre-marquee" aria-hidden="true">
        <div className="ot-pre-track">
          {[...WORDS, ...WORDS, ...WORDS].map((w, i) => (
            <span key={i}>{w}<i>✦</i></span>
          ))}
        </div>
      </div>

      <button
        ref={pillRef}
        className={`ot-pre-pill ${ready ? "is-ready" : ""} ${clicked ? "is-clicked" : ""}`}
        onMouseMove={onMove}
        onClick={enter}
        disabled={!ready}
        aria-label={ready ? "Enter site" : `Loading ${Math.floor(shown)} percent`}
      >
        <span className="ot-pre-glow" />
        <span className="ot-pre-bar" style={{ transform: `scaleX(${shown / 100})` }} />
        <span className="ot-pre-label ot-pre-loading">
          LOADING <b>{Math.floor(shown)}%</b><em className="ot-pre-caret" />
        </span>
        <span className="ot-pre-label ot-pre-enter">ENTER ↵</span>
      </button>

      <div className="ot-pre-foot" style={{ fontFamily: mono }}>
        {ready ? "press enter or click" : "loading avatar & scene"}
      </div>
    </div>
  );
}
