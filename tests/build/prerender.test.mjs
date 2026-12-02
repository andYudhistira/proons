import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {routePaths} from '../../src/routes.js';
import {pageMetadata,escapeHtml} from '../../src/seo.js';
const sharp=createRequire(import.meta.url)('sharp');

test('All routes contain rendered page content and share metadata without JavaScript',async()=>{
 for(const path of routePaths){const file=path==='/'?'dist/index.html':`dist${path}.html`,html=await readFile(file,'utf8'),meta=pageMetadata(path);
  assert.ok(!html.includes('<!--app-html-->'),path);assert.ok(html.includes('<main'),path);assert.ok(html.includes('<a href="/products"'),path);assert.ok(!html.includes('href="#/'),path);
  assert.ok(html.includes(`<title>${escapeHtml(meta.title)}</title>`),path);assert.ok(html.includes(`rel="canonical" href="${meta.canonical}"`),path);assert.ok(html.includes('property="og:description"'),path);
  if(path.includes('/products/')&&!path.endsWith('custom-made'))assert.ok(html.includes('IDR 450.000'),path);
 }
 const about=await readFile('dist/about.html','utf8');assert.ok(about.includes('Inspired by the culture of professional kitchens'));
 const faq=await readFile('dist/faq.html','utf8');assert.ok(faq.includes('Can I add my company logo'));
 const notFound=await readFile('dist/404.html','utf8');assert.ok(notFound.includes('noindex,follow'));assert.ok(notFound.includes('Page not found'));
});
test('Share preview is a real 1200×630 JPEG and search files exist',async()=>{
 const image=await sharp('dist/og/proons-logo.jpg').metadata();assert.equal(image.width,1200);assert.equal(image.height,630);assert.equal(image.format,'jpeg');
 assert.ok((await readFile('dist/robots.txt','utf8')).includes('https://www.proons-on.com/sitemap.xml'));assert.ok((await readFile('dist/sitemap.xml','utf8')).includes('<urlset'));
});
