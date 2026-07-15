import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, "..", "public", "images");

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36";

// Direct Unsplash CDN photo IDs (verified from search results).
const direct = [
  { file: "tokyo-hero.jpg", id: "photo-1770738020602-6481d583369d", w: 2000 },
  { file: "tokyo-buildings.jpg", id: "photo-1708451304251-a1f1de95ab69", w: 1400 },
  { file: "tokyo-skyscrapers.jpg", id: "photo-1768697581499-6230fd9f0ac7", w: 1400 },
  { file: "tokyo-night.jpg", id: "photo-1705486935094-c2642defcc8e", w: 1800 },
  { file: "code-blue.jpg", id: "photo-1743090661056-e51700546169", w: 1600 },
  { file: "code-web.jpg", id: "photo-1774620396033-18782cda8242", w: 1200 },
  { file: "team-sticky.jpg", id: "photo-1758691736903-c60a33e5b83f", w: 1400 },
  { file: "team-highfive.jpg", id: "photo-1758873269317-51888e824b28", w: 1400 },
  { file: "team-office.jpg", id: "photo-1758518731706-be5d5230e5a5", w: 1400 },
  { file: "dashboard-dark.jpg", id: "photo-1771923082503-0a3381c46cef", w: 1200 },
  { file: "analytics.jpg", id: "photo-1551288049-bebda4e38f71", w: 1200 },
  { file: "dev-woman.jpg", id: "photo-1759752393978-92d3ccf09380", w: 1200 },
  { file: "dev-laptop.jpg", id: "photo-1537111261224-6fa49cecda2f", w: 1200 },
];

// Short IDs resolved via the download endpoint (returns image bytes directly).
const shortIds = [
  { file: "ai-neural.jpg", short: "obAFn96Kg-0", w: 1600 },
  { file: "ai-brain.jpg", short: "1I_FQ-KoKC8", w: 1600 },
  { file: "ai-fiber.jpg", short: "pmrFV3JhYps", w: 1400 },
];

async function save(file, buf) {
  await writeFile(join(outDir, file), buf);
  console.log("saved", file, (buf.length / 1024).toFixed(0) + "KB");
}

async function fetchBuf(url) {
  const r = await fetch(url, { headers: { "User-Agent": UA } });
  if (!r.ok) throw new Error(r.status + " " + url);
  return Buffer.from(await r.arrayBuffer());
}

async function main() {
  await mkdir(outDir, { recursive: true });
  for (const { file, id, w } of direct) {
    try {
      const url = `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
      await save(file, await fetchBuf(url));
    } catch (e) {
      console.error("FAIL", file, e.message);
    }
  }
  for (const { file, short, w } of shortIds) {
    try {
      const url = `https://unsplash.com/photos/${short}/download?force=true&w=${w}`;
      await save(file, await fetchBuf(url));
    } catch (e) {
      console.error("FAIL", file, e.message);
    }
  }
}

main();
