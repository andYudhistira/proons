import sharp from 'sharp';
import { readFile } from 'node:fs/promises';

export async function shareImage() {
  const asset = path => new URL(`../public/${path}`, import.meta.url);
  const logo = await sharp(await readFile(asset('assets/PROONS-LOGO.png'))).trim().resize({ width: 420, height: 180, fit: 'inside' }).png().toBuffer();
  const files = ['Pomegranate 1.png', 'Sage Berry 1.png', 'Truffle 1.png'];
  const models = await Promise.all(files.map(async file => sharp(await readFile(asset(`products/models/${file}`))).trim().resize({ width: 200, height: 500, fit: 'inside' }).png().toBuffer()));
  const composites = [{ input: logo, left: 55, top: 235 }];
  for (let index = 0; index < models.length; index++) {
    const metadata = await sharp(models[index]).metadata();
    composites.push({ input: models[index], left: 550 + index * 210, top: 580 - metadata.height });
  }
  return sharp({ create: { width: 1200, height: 630, channels: 3, background: '#ffffff' } }).composite(composites).jpeg({ quality: 88, mozjpeg: true }).toBuffer();
}
