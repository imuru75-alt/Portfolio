// Из headless-скриншота первого экрана (raw-screenshot.png) собирает:
//   public/og-image.png                  — OG-превью 1200x630
//   src/assets/Trophies/viking-portfolio.webp — скриншот для карточки Portfolio
// Запуск: node scripts/make-og-image.mjs <путь к raw-скриншоту>
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const raw = process.argv[2] ?? path.join(root, 'raw-screenshot.png');

const ogOut = path.join(root, 'public', 'og-image.png');
await sharp(raw)
  .resize(1200, 630)
  .png({ palette: true, quality: 80, effort: 8 })
  .toFile(ogOut);

const cardOut = path.join(root, 'src', 'assets', 'Trophies', 'viking-portfolio.webp');
await sharp(raw)
  .resize(800, 420)
  .webp({ quality: 80 })
  .toFile(cardOut);

for (const p of [ogOut, cardOut]) {
  console.log(`${path.relative(root, p)}: ${(fs.statSync(p).size / 1024).toFixed(1)} KB`);
}