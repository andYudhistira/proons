import path from 'node:path';
import { readFile } from 'node:fs/promises';
import { routePaths, normalizePath } from '../src/routes.js';
import { setPageHead, sitemapXml, robotsTxt } from '../src/seo.js';
import { shareImage } from './share-image.mjs';

const isPage = pathname => !/^\/(?:@|__vite|src\/|node_modules\/|_images\/|assets\/|public\/|\.vite\/)/.test(pathname) && !/\.[^/]+$/.test(pathname);
const send = (response, content, type, status = 200) => {
  response.statusCode = status;
  response.setHeader('Content-Type', type);
  response.end(content);
};

export default function seoPages() {
  let config, image;
  return {
    name: 'proons-prerendered-pages',
    configResolved(value) { config = value; },
    transformIndexHtml: { order: 'pre', handler(html, context) { return setPageHead(html, context.path === '/index.html' ? '/' : context.path); } },
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        if (!['GET', 'HEAD'].includes(request.method)) return next();
        const pathname = new URL(request.url, 'http://localhost').pathname;
        try {
          if (pathname === '/robots.txt') return send(response, robotsTxt(), 'text/plain; charset=utf-8');
          if (pathname === '/sitemap.xml') return send(response, sitemapXml(), 'application/xml; charset=utf-8');
          if (pathname === '/og/proons-logo.jpg' || pathname === '/og/proons.jpg') {
            image ||= shareImage();
            return send(response, await image, 'image/jpeg');
          }
          if (!isPage(pathname)) return next();
          const template = await server.transformIndexHtml(pathname, await readFile(path.join(config.root, 'index.html'), 'utf8'));
          const { renderDocument } = await server.ssrLoadModule('/src/entry-server.jsx');
          const rendered = renderDocument(template, pathname);
          send(response, rendered.html, 'text/html; charset=utf-8', rendered.status);
        } catch (error) { server.ssrFixStacktrace(error); next(error); }
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use(async (request, response, next) => {
        const pathname = new URL(request.url, 'http://localhost').pathname;
        if (!isPage(pathname)) return next();
        const normalized = normalizePath(pathname);
        const known = routePaths.includes(normalized);
        const file = known ? normalized === '/' ? 'index.html' : `${normalized.slice(1)}.html` : '404.html';
        try { send(response, await readFile(path.join(config.root, config.build.outDir, file)), 'text/html; charset=utf-8', known ? 200 : 404); } catch (error) { next(error); }
      });
    },
  };
}
