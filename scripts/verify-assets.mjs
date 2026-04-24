import { access } from "node:fs/promises";
import path from "node:path";

const requiredAssets = [
  "hero-coast.jpg",
  "hero-interior.jpg",
  "hero-route.jpg",
  "destination-amalfi.jpg",
  "destination-kyoto.jpg",
  "destination-marrakech.jpg",
  "destination-patagonia.jpg",
  "destination-st-moritz.jpg",
  "destination-zanzibar.jpg",
  "experience-yacht.jpg",
  "experience-architecture.jpg",
  "experience-desert.jpg",
  "experience-alpine.jpg",
  "residence-serafina.jpg",
  "residence-kyoto.jpg",
  "residence-valais.jpg",
  "journal-access.jpg",
  "journal-islands.jpg",
  "journal-winter.jpg",
];

const imageDir = path.join(process.cwd(), "public", "images");
const missing = [];

for (const asset of requiredAssets) {
  try {
    await access(path.join(imageDir, asset));
  } catch {
    missing.push(asset);
  }
}

if (missing.length > 0) {
  console.error(`Missing generated photographic assets: ${missing.join(", ")}`);
  process.exit(1);
}

console.log(`Verified ${requiredAssets.length} local photographic assets.`);
