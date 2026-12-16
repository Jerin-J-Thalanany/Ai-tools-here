import fs from "node:fs";
import path from "node:path";

const outDir = path.join(process.cwd(), "public", "images", "products");
fs.mkdirSync(outDir, { recursive: true });

const items = [
  { file: "jarvis-ai.svg", title: "JARVIS MARK-VII", sub: "NEURAL VOICE CORE", accent1: "#38bdf8", accent2: "#a855f7", icon: "orb" },
  { file: "rag-chatbot.svg", title: "NEXORA RAG", sub: "VECTOR AI ENGINE", accent1: "#60a5fa", accent2: "#c084fc", icon: "nodes" },
  { file: "autoflow-ai.svg", title: "AUTOFLOW AI", sub: "VISION + AGENTS", accent1: "#22d3ee", accent2: "#8b5cf6", icon: "eye" },
  { file: "esp32-sentinel.svg", title: "ESP32-S3", sub: "NEURAL EDGE KIT", accent1: "#3b82f6", accent2: "#a855f7", icon: "chip" },
  { file: "robotic-arm.svg", title: "6-DOF ARM", sub: "ARDUINO KINEMATICS", accent1: "#0ea5e9", accent2: "#9333ea", icon: "arm" },
  { file: "pi5-cluster.svg", title: "PI 5 EDGE", sub: "NVME COMPUTE NODE", accent1: "#38bdf8", accent2: "#7c3aed", icon: "chip" },
  { file: "lora-agro.svg", title: "LORAWAN", sub: "SOLAR IOT ARRAY", accent1: "#06b6d4", accent2: "#8b5cf6", icon: "wave" },
  { file: "jarvis-hub.svg", title: "SMART HUB", sub: "VOICE + ESP32", accent1: "#3b82f6", accent2: "#c084fc", icon: "orb" },
  { file: "vision-rover.svg", title: "VISION ROVER", sub: "ROS2 + SLAM 4WD", accent1: "#22d3ee", accent2: "#a855f7", icon: "rover" },
  { file: "biometric-access.svg", title: "BIOMETRIC", sub: "EDGE ACCESS PORTAL", accent1: "#60a5fa", accent2: "#9333ea", icon: "shield" },
  { file: "kicad-vault.svg", title: "KICAD VAULT", sub: "25+ PCB SCHEMATICS", accent1: "#38bdf8", accent2: "#a855f7", icon: "pcb" },
  { file: "ros2-blueprints.svg", title: "ROS2 + SLAM", sub: "DIGITAL BLUEPRINTS", accent1: "#0ea5e9", accent2: "#c084fc", icon: "nodes" },
];

function renderCenterGlyph(icon, c1, c2) {
  switch (icon) {
    case "orb":
      return `
        <circle cx="300" cy="185" r="68" fill="none" stroke="${c1}" stroke-width="2" stroke-dasharray="10 6" opacity="0.8"/>
        <circle cx="300" cy="185" r="52" fill="none" stroke="${c2}" stroke-width="2.5" stroke-dasharray="22 8" opacity="0.9"/>
        <circle cx="300" cy="185" r="34" fill="url(#coreGrad)" opacity="0.9"/>
        <circle cx="300" cy="185" r="14" fill="#e0f2fe"/>
      `;
    case "chip":
      return `
        <rect x="242" y="127" width="116" height="116" rx="14" fill="#0b1224" stroke="${c1}" stroke-width="2.5"/>
        <rect x="262" y="147" width="76" height="76" rx="8" fill="url(#coreGrad)" opacity="0.85"/>
        <path d="M222 150 h20 M222 173 h20 M222 197 h20 M222 220 h20 M358 150 h20 M358 173 h20 M358 197 h20 M358 220 h20" stroke="${c2}" stroke-width="3" stroke-linecap="round"/>
        <path d="M265 107 v20 M288 107 v20 M312 107 v20 M335 107 v20 M265 243 v20 M288 243 v20 M312 243 v20 M335 243 v20" stroke="${c1}" stroke-width="3" stroke-linecap="round"/>
      `;
    case "pcb":
      return `
        <rect x="225" y="120" width="150" height="130" rx="12" fill="#0b1224" stroke="${c1}" stroke-width="2"/>
        <path d="M245 150 h40 l18 18 h52 M245 185 h30 l14 -14 h66 M245 220 h58 l16 -16 h36" fill="none" stroke="${c2}" stroke-width="2.5"/>
        <circle cx="245" cy="150" r="5" fill="${c1}"/><circle cx="355" cy="168" r="5" fill="${c1}"/>
        <circle cx="245" cy="185" r="5" fill="${c2}"/><circle cx="355" cy="171" r="5" fill="${c2}"/>
        <circle cx="245" cy="220" r="5" fill="${c1}"/><circle cx="355" cy="204" r="5" fill="${c1}"/>
      `;
    case "rover":
      return `
        <rect x="235" y="145" width="130" height="76" rx="12" fill="#0b1224" stroke="${c1}" stroke-width="2.5"/>
        <rect x="218" y="135" width="32" height="16" rx="4" fill="${c2}"/><rect x="350" y="135" width="32" height="16" rx="4" fill="${c2}"/>
        <rect x="218" y="215" width="32" height="16" rx="4" fill="${c2}"/><rect x="350" y="215" width="32" height="16" rx="4" fill="${c2}"/>
        <circle cx="300" cy="183" r="24" fill="url(#coreGrad)" opacity="0.9"/>
      `;
    default:
      return `
        <polygon points="300,115 360,150 360,220 300,255 240,220 240,150" fill="#0b1224" stroke="${c1}" stroke-width="2.5"/>
        <polygon points="300,136 342,160 342,210 300,234 258,210 258,160" fill="url(#coreGrad)" opacity="0.85"/>
        <circle cx="300" cy="185" r="14" fill="#e0f2fe"/>
      `;
  }
}

for (const item of items) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="600" height="400">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#050816"/>
      <stop offset="50%" stop-color="#090f24"/>
      <stop offset="100%" stop-color="#110b29"/>
    </linearGradient>
    <radialGradient id="glow1" cx="50%" cy="45%" r="50%">
      <stop offset="0%" stop-color="${item.accent1}" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="${item.accent1}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="coreGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${item.accent1}"/>
      <stop offset="100%" stop-color="${item.accent2}"/>
    </linearGradient>
    <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
      <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#1e293b" stroke-width="0.7" opacity="0.45"/>
    </pattern>
  </defs>
  <rect width="600" height="400" fill="url(#bg)"/>
  <rect width="600" height="400" fill="url(#grid)"/>
  <circle cx="300" cy="185" r="160" fill="url(#glow1)"/>
  <path d="M40 60 L120 60 L145 85 M560 60 L480 60 L455 85 M40 340 L120 340 L145 315 M560 340 L480 340 L455 315" fill="none" stroke="${item.accent1}" stroke-width="1.5" opacity="0.45"/>
  ${renderCenterGlyph(item.icon, item.accent1, item.accent2)}
  <text x="300" y="315" text-anchor="middle" fill="#f8fafc" font-family="ui-sans-serif, system-ui, sans-serif" font-size="22" font-weight="700" letter-spacing="3">${item.title}</text>
  <text x="300" y="342" text-anchor="middle" fill="${item.accent1}" font-family="ui-monospace, monospace" font-size="13" letter-spacing="2.5">${item.sub}</text>
</svg>`;
  fs.writeFileSync(path.join(outDir, item.file), svg, "utf8");
}

console.log("Generated", items.length, "product SVG assets.");
