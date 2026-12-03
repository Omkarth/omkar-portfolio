import { useState } from "react";
import {
  SiJavascript, SiTypescript, SiPython, SiCplusplus, SiMysql, SiSass, SiReact, SiNextdotjs,
  SiNodedotjs, SiExpress, SiTailwindcss, SiFirebase, SiMongodb, SiBootstrap, SiGithub, SiPostman,
  SiFigma, SiVercel, SiNetlify, SiDrizzle, SiPytorch, SiOpencv, SiFlask, SiMqtt, SiGooglecloud,
  SiWireshark, SiKalilinux, SiPfsense, SiLinux, SiDocker, SiVirtualbox, SiGnubash, SiHuggingface,
  SiScikitlearn, SiPandas, SiNumpy,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { FaAws } from "react-icons/fa6";

// [name, icon, brand colour, group]. White marks (Next, Express, GitHub,
// Vercel) are recoloured per theme so they stay visible in light mode.
const TECH = [
  ["JavaScript", SiJavascript, "#F7DF1E", "languages"],
  ["TypeScript", SiTypescript, "#3178C6", "languages"],
  ["Python", SiPython, "#3776AB", "languages"],
  ["C/C++", SiCplusplus, "#00599C", "languages"],
  ["SQL", SiMysql, "#4479A1", "languages"],
  ["HTML/CSS/Sass", SiSass, "#CC6699", "languages"],
  ["Bash", SiGnubash, "#4EAA25", "languages"],
  ["Wireshark", SiWireshark, "#1679A7", "security"],
  ["Kali Linux", SiKalilinux, "#557C94", "security"],
  ["pfSense", SiPfsense, null, "security"],
  ["Linux", SiLinux, "#FCC624", "security"],
  ["Docker", SiDocker, "#2496ED", "security"],
  ["VirtualBox", SiVirtualbox, "#2F61B4", "security"],
  ["React JS", SiReact, "#61DAFB", "frameworks"],
  ["Next JS", SiNextdotjs, null, "frameworks"],
  ["Node JS", SiNodedotjs, "#5FA04E", "frameworks"],
  ["Express JS", SiExpress, null, "frameworks"],
  ["Tailwind CSS", SiTailwindcss, "#06B6D4", "frameworks"],
  ["Firebase", SiFirebase, "#FFCA28", "frameworks"],
  ["MongoDB", SiMongodb, "#47A248", "frameworks"],
  ["Bootstrap", SiBootstrap, "#7952B3", "frameworks"],
  ["PyTorch", SiPytorch, "#EE4C2C", "ai"],
  ["Hugging Face", SiHuggingface, "#FFD21E", "ai"],
  ["scikit-learn", SiScikitlearn, "#F7931E", "ai"],
  ["pandas", SiPandas, "#E70488", "ai"],
  ["NumPy", SiNumpy, "#4DABCF", "ai"],
  ["OpenCV", SiOpencv, "#5C3EE8", "ai"],
  ["Flask", SiFlask, null, "ai"],
  ["MQTT", SiMqtt, "#660066", "ai"],
  ["AWS", FaAws, "#FF9900", "ai"],
  ["Google Cloud", SiGooglecloud, "#4285F4", "ai"],
  ["Git/GitHub", SiGithub, null, "tools"],
  ["VS Code", VscVscode, "#007ACC", "tools"],
  ["Postman", SiPostman, "#FF6C37", "tools"],
  ["Figma", SiFigma, "#F24E1E", "tools"],
  ["Vercel", SiVercel, null, "tools"],
  ["Netlify", SiNetlify, "#00C7B7", "tools"],
  ["Drizzle ORM", SiDrizzle, "#C5F74F", "tools"],
];

const GROUPS = [["all", "All"], ["security", "Security · Networking"], ["languages", "Languages"], ["frameworks", "Frameworks"], ["ai", "AI · Cloud · IoT"], ["tools", "Tools"]];

export default function TechWall({ dark, accent, card, border, text, textDim }) {
  const [group, setGroup] = useState("all");
  return (
    <div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 18 }}>
        {GROUPS.map(([k, l]) => (
          <button
            key={k}
            onClick={() => setGroup(k)}
            style={{
              fontFamily: "'Space Mono',monospace", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase",
              padding: "7px 14px", borderRadius: 20, cursor: "pointer", transition: "all .25s",
              background: group === k ? `${accent}18` : "transparent",
              border: `1px solid ${group === k ? accent + "55" : border}`,
              color: group === k ? accent : textDim,
            }}
          >
            {l}
          </button>
        ))}
      </div>
      <div className="ot-wall">
        {TECH.map(([name, Icon, color, g]) => {
          const on = group === "all" || group === g;
          const c = color ?? (dark ? "#e8e8f0" : "#1a1a2e");
          return (
            <div
              key={name}
              className={`ot-wall-card ${on ? "" : "is-off"}`}
              style={{ background: card, border: `1px solid ${border}`, "--glow": c, color: text }}
            >
              <div className="ot-wall-logo"><Icon style={{ color: c }} /></div>
              <div style={{ fontSize: 11, color: textDim, letterSpacing: "0.02em" }}>{name}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
