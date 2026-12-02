import { build } from 'vite';
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { routePaths } from '../src/routes.js';
import { sitemapXml, robotsTxt } from '../src/seo.js';
import { shareImage } from './share-image.mjs';

await build();
// Keep source movies locally; the pages serve their compressed MP4s instead.
for (const file of await readdir('dist/about/hero')) {
  if (/\.mov$/i.test(file) || file === 'Proons - Quirky Video online v4.5 FINAL.mp4') await rm(path.join('dist/about/hero', file));
}
const serverDirectory = '.image-cache/prerender';
await build({ build: { ssr: 'src/entry-server.jsx', outDir: serverDirectory, copyPublicDir: false, emptyOutDir: true } });
const { renderDocument } = await import(pathToFileURL(path.resolve(serverDirectory, 'entry-server.js')).href);
const template = await readFile('dist/index.html', 'utf8');
for (const pathname of [...routePaths, '/404']) {
  const file = pathname === '/' ? 'dist/index.html' : `dist${pathname}.html`;
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, renderDocument(template, pathname).html);
}
await mkdir('dist/og', { recursive: true });
const previewImage = await shareImage();
await writeFile('dist/og/proons-logo.jpg', previewImage);
// Existing shared pages may still request the previous image URL.
await writeFile('dist/og/proons.jpg', previewImage);
await writeFile('dist/sitemap.xml', sitemapXml());
await writeFile('dist/robots.txt', robotsTxt());
console.log(`[prerender] Generated ${routePaths.length} pages, a 404 page, social preview, sitemap and robots.txt.`);
