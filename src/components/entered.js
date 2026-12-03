import { useEffect, useState } from "react";

// Tiny shared flag: has the visitor passed the splash screen yet?
// Animations that should play "on arrival" wait for this.
let entered = false;

export function markEntered() {
  if (entered) return;
  entered = true;
  window.dispatchEvent(new Event("ot-entered"));
}

export function useEntered() {
  const [v, setV] = useState(entered);
  useEffect(() => {
    if (entered) { setV(true); return; }
    const on = () => setV(true);
    window.addEventListener("ot-entered", on);
    return () => window.removeEventListener("ot-entered", on);
  }, []);
  return v;
}
