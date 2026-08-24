import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sourceDir = 'C:\\Users\\robsa\\.gemini\\antigravity-ide\\brain\\82aebccc-5edf-4179-a813-48e2e6e7580c';
const destDir = path.join(__dirname, '..', 'public', 'img');

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

const images = [
  { prefix: 'hero_loch_dawn', dest: 'hero-loch-dawn' },
  { prefix: 'hero_loch_mobile', dest: 'hero-loch-mobile' },
  { prefix: 'mission_shoreline', dest: 'mission-shoreline' },
  { prefix: 'work_cleanup', dest: 'work-cleanup' },
  { prefix: 'work_habitat', dest: 'work-habitat' },
  { prefix: 'work_community', dest: 'work-community' },
  { prefix: 'work_outreach', dest: 'work-outreach' },
  { prefix: 'beforeafter_before', dest: 'beforeafter-before' },
  { prefix: 'beforeafter_after', dest: 'beforeafter-after' },
  { prefix: 'where_we_work', dest: 'where-we-work' },
  { prefix: 'getinvolved_volunteers', dest: 'getinvolved-volunteers' },
  { prefix: 'tiktok_still_1', dest: 'tiktok-still-1' },
  { prefix: 'tiktok_still_2', dest: 'tiktok-still-2' }
];

const files = fs.readdirSync(sourceDir);

// Fallbacks for missing images due to quota
const fallbacks = {
  'tiktok-still-3': 'tiktok_still_2',
  'og-image': 'hero_loch_dawn'
};

async function processImage(sourcePath, destName) {
  const destPathBase = path.join(destDir, destName);
  
  // Just copy the original as fallback
  fs.copyFileSync(sourcePath, `${destPathBase}.jpg`);
  console.log(`Copied ${destName}.jpg`);
  
  // Create AVIF and WebP
  try {
    await sharp(sourcePath).webp({ quality: 80 }).toFile(`${destPathBase}.webp`);
    await sharp(sourcePath).avif({ quality: 80 }).toFile(`${destPathBase}.avif`);
    console.log(`Converted ${destName} to WebP and AVIF`);
  } catch (err) {
    console.error(`Error converting ${destName}:`, err);
  }
}

async function run() {
  for (const img of images) {
    const file = files.find(f => f.startsWith(img.prefix) && f.endsWith('.jpg'));
    if (file) {
      await processImage(path.join(sourceDir, file), img.dest);
    } else {
      console.warn(`Could not find source image for ${img.prefix}`);
    }
  }

  for (const [dest, fallbackPrefix] of Object.entries(fallbacks)) {
    const file = files.find(f => f.startsWith(fallbackPrefix) && f.endsWith('.jpg'));
    if (file) {
      await processImage(path.join(sourceDir, file), dest);
    }
  }
  
  console.log('Image processing complete.');
}

run();
