import { collections } from './materials.js';
import { informationPages } from './informationContent.js';

export const routePaths = ['/', '/about', '/products', '/products/vol-1', '/products/custom-made', ...collections.map(product => `/products/${product.id}`), '/media', '/faq', ...Object.keys(informationPages).map(id => `/${id}`)];

export function normalizePath(path = '/') {
  return path.split(/[?#]/)[0].replace(/\/+$/, '') || '/';
}

export function routeFromPath(path) {
  const pathname = normalizePath(path);
  if (pathname === '/') return { page: 'home' };
  if (pathname === '/products') return { page: 'products', view: 'index' };
  if (pathname === '/products/vol-1') return { page: 'products', view: 'collection' };
  if (pathname === '/products/custom-made') return { page: 'products', view: 'custom' };
  const product = collections.find(product => pathname === `/products/${product.id}`);
  if (product) return { page: 'products', view: 'detail', productId: product.id };
  const documentId = Object.keys(informationPages).find(id => pathname === `/${id}`);
  if (documentId) return { page: 'information', documentId };
  if (['/about', '/media', '/faq'].includes(pathname)) return { page: pathname.slice(1) };
  return { page: 'not-found' };
}

export function isPlainClick(event) {
  return !event.defaultPrevented && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

export function navigate(path, { replace = false } = {}) {
  const target = new URL(path, location.origin);
  if (target.origin !== location.origin) return;
  if (target.href !== location.href) history[replace ? 'replaceState' : 'pushState'](null, '', target.pathname + target.search + target.hash);
  window.dispatchEvent(new Event('proons:navigate'));
}

export function interceptNavigation(event) {
  if (!isPlainClick(event)) return;
  const anchor = event.target.closest?.('a[href]');
  if (!anchor || anchor.hasAttribute('download') || (anchor.target && anchor.target !== '_self') || anchor.getAttribute('href').startsWith('#')) return;
  const target = new URL(anchor.href);
  if (target.origin !== location.origin || !routePaths.includes(normalizePath(target.pathname))) return;
  event.preventDefault();
  if (target.pathname === location.pathname && target.search === location.search) {
    window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  } else navigate(target.pathname + target.search + target.hash);
}
