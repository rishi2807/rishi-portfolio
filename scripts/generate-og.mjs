import fs from "node:fs";
import path from "node:path";
import { Resvg } from "@resvg/resvg-js";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "src", "assets", "og");
const POSTS_DIR = path.join(ROOT, "src", "writing", "posts");

fs.mkdirSync(OUT_DIR, { recursive: true });

function escapeXml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function wrapText(text, maxChars = 34, maxLines = 3) {
  const words = String(text || "").trim().split(/\s+/);
  const lines = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length <= maxChars) {
      cur = (cur + " " + w).trim();
    } else {
      if (cur) lines.push(cur);
      cur = w;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (cur && lines.length < maxLines) lines.push(cur);
  return lines;
}

function renderCard({ kicker, title, subtitle, outFile }) {
  const lines = wrapText(title, 30, 3);
  const titleSvg = lines
    .map(
      (line, idx) =>
        `<text x="80" y="${245 + idx * 72}" font-family="DejaVu Serif, Georgia, serif" font-size="56" font-weight="700" fill="#202124">${escapeXml(line)}</text>`
    )
    .join("\n  ");

  const subLines = wrapText(subtitle, 68, 2);
  const subY = 245 + lines.length * 72 + 24;
  const subSvg = subLines
    .map(
      (line, idx) =>
        `<text x="80" y="${subY + idx * 36}" font-family="DejaVu Sans, Arial, sans-serif" font-size="24" fill="#5f6368">${escapeXml(line)}</text>`
    )
    .join("\n  ");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#ffffff"/>
  <rect x="0" y="0" width="1200" height="10" fill="#1a73e8"/>
  <rect x="48" y="48" width="1104" height="534" rx="16" fill="#f8f9fa" stroke="#dadce0" stroke-width="2"/>
  <text x="80" y="132" font-family="DejaVu Sans, Arial, sans-serif" font-size="22" font-weight="700" fill="#1557b0" letter-spacing="1.5">${escapeXml(kicker.toUpperCase())}</text>
  ${titleSvg}
  ${subSvg}
  <line x1="80" y1="504" x2="1120" y2="504" stroke="#dadce0" stroke-width="1.5"/>
  <text x="80" y="548" font-family="DejaVu Serif, Georgia, serif" font-size="24" font-weight="700" fill="#202124">Rishi Sharma</text>
  <text x="270" y="548" font-family="DejaVu Sans, Arial, sans-serif" font-size="22" fill="#5f6368">Lead AI Content Designer at Birdeye</text>
  <text x="1120" y="548" text-anchor="end" font-family="DejaVu Sans Mono, monospace" font-size="22" fill="#1557b0">writerishi.com</text>
</svg>`;

  const resvg = new Resvg(svg, {
    fitTo: { mode: "width", value: 1200 },
  });
  const pngData = resvg.render().asPng();
  fs.writeFileSync(outFile, pngData);
}

// 1. Default site share image
renderCard({
  kicker: "Portfolio & Writing",
  title: "I design content. I build tools. I measure both.",
  subtitle: "Content systems, UX writing, and AI tools built without engineering support.",
  outFile: path.join(OUT_DIR, "default.png"),
});

// 2. Per-post OG images
if (fs.existsSync(POSTS_DIR)) {
  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md"));
  for (const file of files) {
    const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
    const fmMatch = raw.match(/^---\s*([\s\S]*?)\s*---/);
    if (!fmMatch) continue;
    const fm = fmMatch[1];
    const titleM = fm.match(/^title:\s*["']?(.+?)["']?\s*$/m);
    const descM = fm.match(/^description:\s*["']?(.+?)["']?\s*$/m);
    const catM = fm.match(/^category:\s*["']?(.+?)["']?\s*$/m);
    const slug = file.replace(/\.md$/, "");
    renderCard({
      kicker: catM ? catM[1] : "Writing",
      title: titleM ? titleM[1] : slug,
      subtitle: descM ? descM[1] : "Practical notes on AI in content design, UX writing, and content systems.",
      outFile: path.join(OUT_DIR, `${slug}.png`),
    });
  }
}

console.log("Generated OG images in", OUT_DIR);
