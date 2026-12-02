import { collections } from './materials.js';
import { informationPages } from './informationContent.js';
import { normalizePath, routePaths } from './routes.js';
import { siteUrl } from './siteConfig.js';

const descriptions = {
  '/': 'Chef Inspired Workwear for All. Explore PROONS aprons in Pomegranate, Sage Berry and Truffle, or create a custom apron for your craft.',
  '/about': 'Meet PROONS: durable, comfortable and functional workwear inspired by professional kitchens, made for chefs, baristas, florists and makers.',
  '/products': 'Discover the PROONS Vol. 1 apron collection or start a custom-made apron brief for your team and business.',
  '/products/vol-1': 'Explore PROONS Vol. 1 aprons in three signature colors: Pomegranate, Sage Berry and Truffle. View photos, details and the size guide.',
  '/products/custom-made': 'Build a custom PROONS apron brief: choose style, fabric, colors and branding, then discuss your order with our team on WhatsApp.',
  '/media': 'Explore PROONS events, studio visits and client projects, from Brookland Coffee and HOUM Coffee to Koufuku and The 5th Bell.',
  '/faq': 'Find answers about PROONS apron customization, logo applications, minimum orders, production timelines, shipping and custom orders.',
  '/shipping-policy': 'Read the PROONS shipping policy for delivery across Indonesia, shipping costs, processing times, tracking and delivery issues.',
  '/terms-and-conditions': 'Read PROONS order terms covering quantities, customization, pricing, payment, production timelines, quality claims and shipping.',
  '/partner-benefits': 'Explore PROONS partner benefits: special pricing, apron personalization, flexible orders, dedicated support and collaborations.',
};
const titles = { '/': 'PROONS — Chef Inspired Workwear for All', '/about': 'About', '/products': 'Products', '/products/vol-1': 'Vol. 1', '/products/custom-made': 'Custom Made', '/media': 'Media', '/faq': 'FAQs', ...Object.fromEntries(Object.entries(informationPages).map(([id, page]) => [`/${id}`, page.title])) };
export const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);

export function pageMetadata(path) {
  const pathname = normalizePath(path), product = collections.find(product => pathname === `/products/${product.id}`);
  const known = routePaths.includes(pathname);
  const title = product ? `${product.label} Apron — PROONS` : pathname === '/' ? titles[pathname] : `${titles[pathname] || 'Page not found'} — PROONS`;
  return {
    title,
    description: product ? `${product.label} full apron from PROONS Vol. 1. Explore product photos, apron details, size guide and care instructions. ${product.price}.` : descriptions[pathname] || 'The requested PROONS page could not be found. Explore our apron collections and custom workwear.',
    canonical: known ? new URL(pathname, siteUrl).href : null,
    image: `${siteUrl}/og/proons.jpg`,
    imageAlt: 'PROONS with Pomegranate, Sage Berry and Truffle aprons',
    noindex: !known,
  };
}

export function metadataTags(path) {
  const meta = pageMetadata(path), tag = (name, content, property = false) => `<meta ${property ? 'property' : 'name'}="${name}" content="${escapeHtml(content)}"/>`;
  return [
    `<title>${escapeHtml(meta.title)}</title>`, tag('description', meta.description),
    ...(meta.canonical ? [`<link rel="canonical" href="${escapeHtml(meta.canonical)}"/>`] : []),
    tag('robots', meta.noindex ? 'noindex,follow' : 'index,follow'),
    tag('og:type', 'website', true), tag('og:site_name', 'PROONS', true), tag('og:title', meta.title, true), tag('og:description', meta.description, true),
    ...(meta.canonical ? [tag('og:url', meta.canonical, true)] : []),
    tag('og:image', meta.image, true), tag('og:image:width', '1200', true), tag('og:image:height', '630', true), tag('og:image:alt', meta.imageAlt, true),
    tag('twitter:card', 'summary_large_image'), tag('twitter:title', meta.title), tag('twitter:description', meta.description), tag('twitter:image', meta.image), tag('twitter:image:alt', meta.imageAlt),
  ].join('\n');
}

export function applyPageMetadata(path) {
  const template = document.createElement('template');
  template.innerHTML = metadataTags(path);
  document.head.querySelectorAll('title,meta[name="description"],meta[name="robots"],link[rel="canonical"],meta[property^="og:"],meta[name^="twitter:"]').forEach(node => node.remove());
  document.head.append(template.content);
}

export function setPageHead(html, path) {
  return html.replace(/<!--proons-seo-start-->[\s\S]*?<!--proons-seo-end-->/, `<!--proons-seo-start-->\n${metadataTags(path)}\n<!--proons-seo-end-->`);
}

export const sitemapXml = () => `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routePaths.map(path => `<url><loc>${escapeHtml(new URL(path, siteUrl).href)}</loc></url>`).join('')}</urlset>`;
export const robotsTxt = () => `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`;
