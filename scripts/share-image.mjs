import sharp from 'sharp';
import { readFile } from 'node:fs/promises';

export async function shareImage() {
  const asset = path => new URL(`../public/${path}`, import.meta.url);
  // Keep the complete logo inside the central square for cropped share thumbnails.
  const logo = await sharp(await readFile(asset('assets/PROONS-LOGO.png'))).trim().resize({ width: 560, height: 300, fit: 'inside' }).png().toBuffer();
  const { width, height } = await sharp(logo).metadata();
  return sharp({ create: { width: 1200, height: 630, channels: 3, background: '#ffffff' } })
    .composite([{ input: logo, left: Math.floor((1200 - width) / 2), top: Math.floor((630 - height) / 2) }])
    .jpeg({ quality: 88, mozjpeg: true }).toBuffer();
}
