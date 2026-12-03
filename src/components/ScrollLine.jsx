import { useEffect, useRef } from "react";

// Timeline spine that fills as the section scrolls past, with a pulsing dot at
// the leading edge. Reads layout in rAF and writes a single transform.
export default function ScrollLine({ accent, accent2, track }) {
  const wrap = useRef(null);
  const fill = useRef(null);
  const dot = useRef(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = wrap.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (window.innerHeight * 0.6 - r.top) / r.height));
      fill.current.style.transform = `scaleY(${p})`;
      dot.current.style.top = `${p * 100}%`;
      dot.current.style.opacity = p > 0.005 && p < 0.995 ? 1 : p >= 0.995 ? 0.6 : 0;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={wrap} style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 2 }}>
      <div style={{ position: "absolute", inset: 0, background: track }} />
      <div
        ref={fill}
        style={{
          position: "absolute", inset: 0, transformOrigin: "top",
          transform: "scaleY(0)",
          background: `linear-gradient(to bottom, transparent, ${accent} 30%, ${accent2})`,
          boxShadow: `0 0 12px ${accent}66`,
        }}
      />
      <div
        ref={dot}
        className="ot-timeline-dot"
        style={{ position: "absolute", left: "50%", top: 0, width: 10, height: 10, borderRadius: "50%", background: accent, transform: "translate(-50%,-50%)", opacity: 0, "--dot": accent }}
      />
    </div>
  );
}
