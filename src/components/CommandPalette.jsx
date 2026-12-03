import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, CornerDownLeft } from "lucide-react";

// ⌘K / Ctrl+K palette. Commands are passed in so the palette stays dumb.
// Each command: { id, group, label, hint?, run() }.
export default function CommandPalette({ commands, accent, dark }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const [toast, setToast] = useState(null);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("ot-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("ot-palette", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) { setQ(""); setSel(0); setTimeout(() => inputRef.current?.focus(), 10); }
  }, [open]);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return commands;
    // Simple subsequence match so "cyb" or "gth" both work
    const score = (label) => {
      const l = label.toLowerCase();
      if (l.includes(s)) return 2;
      let j = 0;
      for (const ch of l) if (ch === s[j]) j++;
      return j === s.length ? 1 : 0;
    };
    return commands
      .map((c) => [c, score(`${c.group} ${c.label}`)])
      .filter(([, sc]) => sc > 0)
      .sort((a, b) => b[1] - a[1])
      .map(([c]) => c);
  }, [q, commands]);

  useEffect(() => { setSel(0); }, [q]);

  const run = (c) => {
    if (!c) return;
    setOpen(false);
    const msg = c.run({ navigate });
    if (typeof msg === "string") {
      setToast(msg);
      setTimeout(() => setToast(null), 1800);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(list.length - 1, s + 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(0, s - 1)); }
    if (e.key === "Enter") { e.preventDefault(); run(list[sel]); }
  };

  const panel = dark ? "#0d1324" : "#ffffff";
  const textC = dark ? "#e8e8f0" : "#1a1a2e";
  const dim = dark ? "#8e96b0" : "#5b5e78";
  const bd = dark ? "rgba(140,160,255,0.14)" : "rgba(20,30,60,0.12)";

  let lastGroup = null;
  return (
    <>
      {open && (
        <div className="ot-cmd-backdrop" onClick={() => setOpen(false)}>
          <div className="ot-cmd" onClick={(e) => e.stopPropagation()} style={{ background: panel, border: `1px solid ${bd}`, color: textC }} role="dialog" aria-label="Command palette">
            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 16px", borderBottom: `1px solid ${bd}` }}>
              <Search size={16} style={{ color: accent }} />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Type a command or search…"
                style={{ flex: 1, background: "transparent", border: "none", outline: "none", color: textC, fontSize: 15, fontFamily: "'DM Sans',sans-serif" }}
              />
              <kbd className="ot-kbd" style={{ color: dim, borderColor: bd }}>esc</kbd>
            </div>
            <div style={{ maxHeight: 360, overflowY: "auto", padding: 6 }}>
              {list.length === 0 && <div style={{ padding: 20, textAlign: "center", color: dim, fontSize: 13 }}>No matches</div>}
              {list.map((c, i) => {
                const header = c.group !== lastGroup ? c.group : null;
                lastGroup = c.group;
                return (
                  <div key={c.id}>
                    {header && (
                      <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", color: dim, padding: "10px 10px 4px" }}>{header}</div>
                    )}
                    <div
                      onMouseEnter={() => setSel(i)}
                      onClick={() => run(c)}
                      style={{
                        display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10,
                        padding: "9px 10px", borderRadius: 6, cursor: "pointer", fontSize: 14,
                        background: i === sel ? `${accent}14` : "transparent",
                        borderLeft: `2px solid ${i === sel ? accent : "transparent"}`,
                      }}
                    >
                      <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        {c.icon && <c.icon size={15} style={{ color: i === sel ? accent : dim }} />}
                        {c.label}
                      </span>
                      {i === sel ? <CornerDownLeft size={13} style={{ color: accent }} /> : c.hint && <span style={{ fontSize: 11, color: dim }}>{c.hint}</span>}
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{ display: "flex", gap: 14, padding: "8px 14px", borderTop: `1px solid ${bd}`, fontFamily: "'Space Mono',monospace", fontSize: 10, color: dim }}>
              <span><kbd className="ot-kbd" style={{ borderColor: bd }}>↑↓</kbd> navigate</span>
              <span><kbd className="ot-kbd" style={{ borderColor: bd }}>↵</kbd> run</span>
              <span style={{ marginLeft: "auto" }}>omkar@portfolio:~$</span>
            </div>
          </div>
        </div>
      )}
      {toast && <div className="ot-toast" style={{ borderColor: `${accent}55`, color: accent }}>{toast}</div>}
    </>
  );
}
