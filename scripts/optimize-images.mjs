import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const imagesDir = path.resolve('public/images');
const widths = [640, 1280];

async function run() {
  const files = fs.readdirSync(imagesDir).filter((f) => f.toLowerCase().endsWith('.jpg'));
  for (const file of files) {
    const inputPath = path.join(imagesDir, file);
    const baseName = file.replace(/\.jpg$/i, '');

    for (const width of widths) {
      const outPath = path.join(imagesDir, `${baseName}-${width}.webp`);
      await sharp(inputPath)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 82 })
        .toFile(outPath);
    }
    console.log(`Optimized ${file} -> ${baseName}-640.webp, ${baseName}-1280.webp`);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
