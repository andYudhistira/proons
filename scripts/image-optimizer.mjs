import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdir, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const virtualId = 'virtual:proons-images';
const resolvedId = `\0${virtualId}`;
const raster = /\.(jpe?g|png|webp|avif)$/i;
const recipe = 'webp-82-alpha100-480-960-1600-v1';

async function imageFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const groups = await Promise.all(entries.filter(entry => !entry.name.startsWith('.')).map(entry => {
    const file = path.join(directory, entry.name);
    return entry.isDirectory() ? imageFiles(file) : raster.test(entry.name) ? [file] : [];
  }));
  return groups.flat();
}

// Originals stay untouched. Cached derivatives are regenerated only when a file changes.
async function optimize(root) {
  const publicDir = path.join(root, 'public');
  const cacheDir = path.join(root, '.image-cache');
  await mkdir(cacheDir, { recursive: true });
  let previous = {};
  try { previous = JSON.parse(await readFile(path.join(cacheDir, 'manifest.json'), 'utf8')); } catch {}
  const manifest = {};
  const files = await imageFiles(publicDir);
  let generated = 0, originalBytes = 0, optimizedBytes = 0;
  const queue = [...files];
  // Limit concurrent decodes: some supplied photos are more than 40 megapixels.
  await Promise.all(Array.from({ length: 2 }, async () => {
    for (let file; (file = queue.shift());) {
      const url = '/' + path.relative(publicDir, file).split(path.sep).join('/');
      const info = await stat(file);
      const signature = `${recipe}:${info.size}:${info.mtimeMs}`;
      const cached = previous[url];
      if (cached?.signature === signature && cached.variants.every(variant => existsSync(path.join(cacheDir, variant.file)))) {
        manifest[url] = cached;
      } else {
        const buffer = await readFile(file);
        const hash = createHash('sha256').update(recipe).update(buffer).digest('hex').slice(0, 20);
        const metadata = await sharp(buffer).metadata();
        const rotated = [5, 6, 7, 8].includes(metadata.orientation);
        const width = rotated ? metadata.height : metadata.width;
        const height = rotated ? metadata.width : metadata.height;
        const widths = [...new Set([480, 960, Math.min(1600, width)].filter(size => size <= width))].sort((a, b) => a - b);
        const variants = [];
        for (const size of widths) {
          const name = `${hash}-${size}.webp`;
          const output = path.join(cacheDir, name);
          if (!existsSync(output)) {
            await sharp(buffer).rotate().resize({ width: size, withoutEnlargement: true })
              .webp({ quality: 82, alphaQuality: 100, effort: 4 }).toFile(output);
          }
          variants.push({ file: name, width: size, bytes: (await stat(output)).size });
        }
        manifest[url] = { signature, width, height, variants };
        generated++;
      }
      originalBytes += info.size;
      optimizedBytes += manifest[url].variants.at(-1).bytes;
    }
  }));
  await writeFile(path.join(cacheDir, 'manifest.json'), JSON.stringify(manifest));
  if (generated) console.log(`[images] Optimized ${generated} images; largest variants ${(optimizedBytes / 1024 / 1024).toFixed(1)} MB vs ${(originalBytes / 1024 / 1024).toFixed(1)} MB originals.`);
  return { manifest, cacheDir };
}

export default function imageOptimizer() {
  let config, images;
  return {
    name: 'proons-responsive-images',
    configResolved(value) { config = value; },
    async buildStart() { images = await optimize(config.root); },
    resolveId(id) { if (id === virtualId) return resolvedId; },
    load(id) {
      if (id !== resolvedId) return;
      const entries = Object.fromEntries(Object.entries(images.manifest).map(([url, image]) => [url, {
        width: image.width, height: image.height,
        variants: image.variants.map(variant => ({ width: variant.width, src: `${config.base}_images/${variant.file}` })),
      }]));
      return `export default ${JSON.stringify(entries)};`;
    },
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const prefix = `${config.base}_images/`;
        const url = request.url?.split('?')[0];
        if (!url?.startsWith(prefix)) return next();
        const name = url.slice(prefix.length);
        if (!/^[a-f0-9]{20}-\d+\.webp$/.test(name)) return next();
        readFile(path.join(images.cacheDir, name)).then(buffer => {
          response.setHeader('Content-Type', 'image/webp');
          response.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          response.end(buffer);
        }).catch(next);
      });
      let timer, updating = Promise.resolve();
      const update = file => {
        if (!file.startsWith(path.join(config.root, 'public') + path.sep) || !raster.test(file) || path.basename(file).startsWith('.')) return;
        clearTimeout(timer);
        timer = setTimeout(() => {
          updating = updating.then(async () => {
            images = await optimize(config.root);
            const module = server.moduleGraph.getModuleById(resolvedId);
            if (module) server.moduleGraph.invalidateModule(module);
            server.ws.send({ type: 'full-reload' });
          }).catch(error => server.config.logger.error(error.stack));
        }, 300);
      };
      for (const event of ['add', 'change', 'unlink']) server.watcher.on(event, update);
      server.httpServer?.once('close', () => {
        clearTimeout(timer);
        for (const event of ['add', 'change', 'unlink']) server.watcher.off(event, update);
      });
    },
    async generateBundle() {
      if (config.build.ssr) return;
      const emitted = new Set();
      for (const image of Object.values(images.manifest)) for (const variant of image.variants) {
        if (emitted.has(variant.file)) continue;
        emitted.add(variant.file);
        this.emitFile({ type: 'asset', fileName: `_images/${variant.file}`, source: await readFile(path.join(images.cacheDir, variant.file)) });
      }
    },
    async writeBundle() {
      if (config.build.ssr) return;
      // Ship only derivatives for photo collections; asset originals remain for icons/CSS.
      for (const url of Object.keys(images.manifest)) {
        if (/^\/(about|media|products)\//.test(url)) await rm(path.join(config.root, config.build.outDir, url.slice(1)), { force: true });
      }
    },
  };
}
