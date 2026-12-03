import { useEffect, useState } from "react";

// Vertical slot-machine of roles ("I'm a …"). Loops seamlessly by appending a
// copy of the first role and snapping back without a transition.
export default function RoleTicker({ roles, color, height = 44, fontSize = 30, interval = 2200 }) {
  const [i, setI] = useState(0);
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    const id = setInterval(() => setI((v) => v + 1), interval);
    return () => clearInterval(id);
  }, [interval]);

  useEffect(() => {
    if (i === roles.length) {
      const t = setTimeout(() => { setAnimate(false); setI(0); }, 650);
      return () => clearTimeout(t);
    }
    if (!animate) {
      const r = requestAnimationFrame(() => setAnimate(true));
      return () => cancelAnimationFrame(r);
    }
  }, [i, roles.length, animate]);

  return (
    <div style={{ height, overflow: "hidden", position: "relative" }} aria-live="polite">
      <div
        style={{
          transform: `translateY(${-i * height}px)`,
          transition: animate ? "transform .6s cubic-bezier(.65,0,.35,1)" : "none",
        }}
      >
        {[...roles, roles[0]].map((r, k) => (
          <div
            key={k}
            aria-hidden={k % roles.length !== i % roles.length}
            style={{
              height, lineHeight: `${height}px`, fontSize, fontWeight: 700,
              fontFamily: "'Syne', sans-serif", letterSpacing: "-0.02em",
              color, whiteSpace: "nowrap",
            }}
          >
            {r}
          </div>
        ))}
      </div>
    </div>
  );
}
