import { useRef } from "react";
import { Github, Linkedin, Mail, FileDown } from "lucide-react";
import { SiHuggingface } from "react-icons/si";

const LINKS = [
  { icon: Github, label: "GitHub", href: "https://github.com/Omkarth" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/omkar-thombre-7a90a6262/" },
  { icon: SiHuggingface, label: "Hugging Face", href: "https://huggingface.co/Omk07" },
  { icon: Mail, label: "Email", href: "mailto:unientreeomkar@gmail.com" },
  { icon: FileDown, label: "Resume", href: "/resume.pdf" },
];

function MagneticIcon({ link, color, hover }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.45;
    const y = (e.clientY - r.top - r.height / 2) * 0.45;
    ref.current.style.transform = `translate(${x}px, ${y}px) scale(1.15)`;
    ref.current.style.color = hover;
  };
  const onLeave = () => {
    ref.current.style.transform = "";
    ref.current.style.color = color;
  };
  const external = link.href.startsWith("http") || link.href.endsWith(".pdf");
  return (
    <span className="ot-rail-slot" onMouseMove={onMove} onMouseLeave={onLeave}>
      <a
        ref={ref}
        href={link.href}
        target={external ? "_blank" : undefined}
        rel="noreferrer"
        aria-label={link.label}
        title={link.label}
        style={{ color, transition: "transform .25s ease-out, color .25s" }}
      >
        <link.icon size={18} />
      </a>
    </span>
  );
}

// Fixed left-edge icon rail with magnetic hover (desktop only).
export default function SocialRail({ color, hover, line }) {
  return (
    <div className="ot-rail">
      {LINKS.map((l) => <MagneticIcon key={l.label} link={l} color={color} hover={hover} />)}
      <span style={{ width: 1, height: 70, background: `linear-gradient(${line}, transparent)`, marginTop: 6 }} />
    </div>
  );
}
