import {
  Brain,
  BarChart3,
  ClipboardCheck,
  Sparkles,
  Cpu,
  Smartphone,
  Database,
  Puzzle,
  Lightbulb,
  Search,
  Users,
  MessagesSquare,
  Crown,
  Code2,
} from "lucide-react";

// Simple Icons CDN — public, no install needed. Tinted in accent teal.
const TINT = "5eead4";
const si = (slug) => `https://cdn.simpleicons.org/${slug}/${TINT}`;

// Map skill name -> { type: "img"|"lucide", value }
const SKILL_ICON_MAP = {
  Python: { type: "img", src: si("python") },
  Java: { type: "img", src: si("openjdk") },
  "C++": { type: "img", src: si("cplusplus") },
  JavaScript: { type: "img", src: si("javascript") },
  SQL: { type: "img", src: si("mysql") },

  "Machine Learning": { type: "lucide", Icon: Brain },
  "Data Analytics": { type: "lucide", Icon: BarChart3 },
  "Model Evaluation": { type: "lucide", Icon: ClipboardCheck },
  "Prompt Engineering": { type: "lucide", Icon: Sparkles },
  "AI Integrations": { type: "lucide", Icon: Cpu },
  "Data Visualization": { type: "lucide", Icon: BarChart3 },

  HTML: { type: "img", src: si("html5") },
  CSS: { type: "img", src: si("css") },
  "React.js": { type: "img", src: si("react") },
  "Node.js": { type: "img", src: si("nodedotjs") },
  "Express.js": { type: "img", src: si("express") },
  "Responsive Design": { type: "lucide", Icon: Smartphone },

  MongoDB: { type: "img", src: si("mongodb") },
  MySQL: { type: "img", src: si("mysql") },
  Firebase: { type: "img", src: si("firebase") },
  "Database Design": { type: "lucide", Icon: Database },

  "Git & GitHub": { type: "img", src: si("github") },
  "VS Code": { type: "img", src: si("visualstudiocode") },

  "Problem Solving": { type: "lucide", Icon: Puzzle },
  "Product Thinking": { type: "lucide", Icon: Lightbulb },
  "Critical Thinking": { type: "lucide", Icon: Search },
  "Team Collaboration": { type: "lucide", Icon: Users },
  Communication: { type: "lucide", Icon: MessagesSquare },
  Leadership: { type: "lucide", Icon: Crown },
};

export const SkillIcon = ({ name, size = 14 }) => {
  const entry = SKILL_ICON_MAP[name];
  if (!entry) {
    return <Code2 size={size} className="text-[color:var(--accent)]" />;
  }
  if (entry.type === "img") {
    return (
      <img
        src={entry.src}
        alt=""
        aria-hidden="true"
        width={size}
        height={size}
        className="shrink-0"
        style={{ width: size, height: size, objectFit: "contain" }}
      />
    );
  }
  const Icon = entry.Icon;
  return <Icon size={size} className="text-[color:var(--accent)] shrink-0" />;
};
