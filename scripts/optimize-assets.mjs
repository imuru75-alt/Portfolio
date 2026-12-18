import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const assetsDir = path.join(root, 'src', 'assets');

// Исходник -> kebab-case WebP. width — максимальная ширина отображения x2 (retina).
const optimizeList = [
  { from: 'Trophies/Egg-Gnes.png', to: 'Trophies/egg-gnes.webp', width: 500 },
  { from: 'Trophies/techrent.png', to: 'Trophies/techrent.webp', width: 1000 },
  { from: 'Trophies/digital-agency.png', to: 'Trophies/digital-agency.webp', width: 1000 },
  { from: 'Trophies/logoipsum.png', to: 'Trophies/logoipsum.webp', width: 1000 },
  { from: 'Arsenal/Sword2-no-bg-preview (carve.photos).png', to: 'Arsenal/sword-no-bg.webp', width: 300 },
  { from: 'Arsenal/chain-texture.png', to: 'Arsenal/chain-texture.webp', width: 60 },
  { from: 'Arsenal/axe.png', to: 'Arsenal/axe.webp', width: 240 },
  { from: 'Arsenal/shield.png', to: 'Arsenal/shield.webp', width: 280 },
  { from: 'Arsenal/hammer.png', to: 'Arsenal/hammer.webp', width: 240 },
  { from: 'Contact/valley-bg.jpg', to: 'Contact/valley-bg.webp', width: 1600 },
];

// Файлы, не используемые ни в одном импорте.
const unusedList = [
  'Trophies/Egg1.png',
  'Arsenal/scroll1.png',
  'Arsenal/Sword.jpg',
  'Arsenal/Sword2.jpg',
  'Arsenal/Sword-no-bg-preview (carve.photos).png',
  'Contact/Doska-2.jpg',
  'react.svg',
];

let totalBefore = 0;
let totalAfter = 0;

for (const { from, to, width } of optimizeList) {
  const src = path.join(assetsDir, from);
  const out = path.join(assetsDir, to);
  if (!fs.existsSync(src)) {
    console.log(`skip (нет исходника): ${from}`);
    continue;
  }
  const before = fs.statSync(src).size;
  await sharp(src)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(out);
  const after = fs.statSync(out).size;
  fs.rmSync(src);
  totalBefore += before;
  totalAfter += after;
  console.log(`${from} -> ${to}: ${(before / 1024).toFixed(1)} KB -> ${(after / 1024).toFixed(1)} KB`);
}

for (const rel of unusedList) {
  const p = path.join(assetsDir, rel);
  if (fs.existsSync(p)) {
    fs.rmSync(p);
    console.log(`удалён неиспользуемый: ${rel}`);
  }
}

console.log(`\nИтого оптимизировано: ${(totalBefore / 1024).toFixed(1)} KB -> ${(totalAfter / 1024).toFixed(1)} KB`);