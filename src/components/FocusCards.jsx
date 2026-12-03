import { useState } from "react";
import { Shield, Brain, Layers, GraduationCap } from "lucide-react";

const AREAS = [
  {
    icon: GraduationCap, title: "Teaching", sub: "3 cybersecurity courses",
    text: "Casual TA at Adelaide University: malware-analysis practicals, VirtualBox network labs and SOC simulations. I mark against rubrics, write feedback, and build the worksheets, answer keys and CTF challenges students use.",
    tags: ["Canvas", "RangeForce", "Cyberbit", "CTF", "VirtualBox", "pfSense"],
  },
  {
    icon: Shield, title: "Security", sub: "Secure systems & SecOps",
    text: "Encrypted protocols, SOC tooling and incident response. I design systems assuming someone is trying to break them, then audit them like I'm that someone.",
    tags: ["RSA-4096", "WebSockets", "asyncio", "MITRE ATT&CK", "Secure Coding", "Incident Response"],
  },
  {
    icon: Brain, title: "AI & ML", sub: "Models from scratch",
    text: "From CyberLLM — a 1.13B-parameter security LLM pretrained from scratch on 7B tokens, with a 350M model live on Hugging Face — to real-time computer vision at 95% accuracy.",
    tags: ["PyTorch", "LLaMA-3", "Hugging Face", "SentencePiece", "OpenCV", "YOLOv8"],
  },
  {
    icon: Layers, title: "Full-Stack", sub: "Web, cloud & IoT",
    text: "Production web apps and data pipelines: React front-ends, Node back-ends, cloud analytics and IoT sensor fleets.",
    tags: ["React", "Next JS", "Node JS", "Tailwind", "AWS", "MQTT"],
  },
];

// Horizontal accordion: hovering (or tapping) a card widens it and reveals the
// details, with dashed borders that draw in and HUD-style corner brackets.
export default function FocusCards({ accent, accent2, card, border, text, textDim }) {
  const [active, setActive] = useState(null);
  return (
    <div className="ot-focus" onMouseLeave={() => setActive(null)}>
      {AREAS.map((a, i) => {
        const on = active === i;
        const dim = active !== null && !on;
        return (
          <div
            key={a.title}
            className={`ot-focus-card ${on ? "is-on" : ""} ${dim ? "is-dim" : ""}`}
            onMouseEnter={() => setActive(i)}
            onClick={() => setActive(on ? null : i)}
            style={{ background: card, "--acc": accent, "--acc2": accent2, "--bd": border, color: text }}
          >
            <span className="ot-focus-dash" aria-hidden="true" />
            <i className="ot-c ot-c1" /><i className="ot-c ot-c2" /><i className="ot-c ot-c3" /><i className="ot-c ot-c4" />
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
              <span style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, color: accent, letterSpacing: "0.2em" }}>0{i + 1}</span>
              <span className="ot-focus-icon"><a.icon size={18} /></span>
            </div>
            <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: 26, fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 4 }}>{a.title}</h3>
            <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: textDim }}>{a.sub}</div>
            <div className="ot-focus-body">
              <p style={{ fontSize: 14, lineHeight: 1.7, color: textDim, margin: "18px 0 16px" }}>{a.text}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {a.tags.map((t) => (
                  <span key={t} style={{ fontFamily: "'Space Mono',monospace", fontSize: 10, padding: "4px 10px", borderRadius: 20, border: `1px solid ${accent}40`, background: `${accent}10`, color: accent }}>{t}</span>
                ))}
              </div>
            </div>
            <span className="ot-focus-arrow" aria-hidden="true" />
          </div>
        );
      })}
    </div>
  );
}
