import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const PUBLIC_DIR = path.resolve('./public');
const OPTIMIZED_DIR = path.join(PUBLIC_DIR, 'optimized');
const IMAGES_DIR = path.join(OPTIMIZED_DIR, 'images');

async function main() {
  console.log('Fiziksel optimizasyon ve klasör taşıma işlemi başlıyor...');

  // Klasörleri oluştur
  await fs.mkdir(path.join(IMAGES_DIR, 'hero'), { recursive: true });
  await fs.mkdir(path.join(IMAGES_DIR, 'icons'), { recursive: true });
  await fs.mkdir(path.join(IMAGES_DIR, 'gallery'), { recursive: true });

  // 1. icon.png (6.37 MB) -> logo.webp
  const iconPath = path.join(PUBLIC_DIR, 'icon.png');
  const logoDest = path.join(IMAGES_DIR, 'icons', 'logo.webp');
  try {
    await sharp(iconPath)
      .resize({ width: 600, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(logoDest);
    console.log('✅ icon.png başarıyla logo.webp olarak optimize edildi.');
  } catch (err) {
    console.error('❌ icon.png optimizasyon hatası:', err);
  }

  // 2. weareworking.avif -> hero/weareworking.avif
  const heroSrc = path.join(PUBLIC_DIR, 'weareworking.avif');
  const heroDest = path.join(IMAGES_DIR, 'hero', 'weareworking.avif');
  try {
    await fs.copyFile(heroSrc, heroDest);
    console.log('✅ weareworking.avif başarıyla hero/ klasörüne taşındı.');
  } catch (err) {
    console.error('❌ weareworking.avif taşıma hatası:', err);
  }

  // 3. Referans logoları -> gallery/
  const logos = [
    'anemon-logo.webp',
    'dedeman-logo.webp',
    'divan-logo.webp',
    'hilton-logo.webp',
    'ramada-logo.webp',
    'rixos-logo.webp',
    'sheraton-logo.webp',
    'titanic-hotel-logo.webp'
  ];

  for (const logo of logos) {
    const src = path.join(PUBLIC_DIR, logo);
    const dest = path.join(IMAGES_DIR, 'gallery', logo);
    try {
      await fs.copyFile(src, dest);
      console.log(`✅ ${logo} başarıyla gallery/ klasörüne taşındı.`);
    } catch (err) {
      console.error(`❌ ${logo} taşıma hatası:`, err);
    }
  }

  console.log('Fiziksel optimizasyon tamamlandı.');
}

main().catch(console.error);
