import { collections } from './materials.js';
import { informationPages } from './informationContent.js';
import { normalizePath, routePaths } from './routes.js';
import { siteUrl } from './siteConfig.js';

const descriptions = {
  '/': 'Chef Inspired Workwear for All. From professional kitchens to everyday craft, find your PROONS apron or create one of your own.',
  '/about': 'Inspired by professional kitchens. Made for every craft. Meet PROONS, workwear that brings comfort, function and durability to your day.',
  '/products': 'Find your everyday workwear. Explore PROONS Vol. 1 aprons or create a custom apron for your team, business or craft.',
  '/products/vol-1': 'Meet your everyday apron. Discover PROONS Vol. 1 in Pomegranate, Sage Berry and Truffle, with details designed to work with you.',
  '/products/custom-made': 'Your craft, your apron. Choose your style, fabric, colors and branding, and create a custom PROONS apron with our team.',
  '/media': 'PROONS at work. A closer look at the people, places and projects behind our aprons, from coffee counters to creative spaces.',
  '/faq': 'Have a question? Find the details on PROONS aprons, customization, minimum orders, production timelines and shipping.',
  '/shipping-policy': 'From our hands to your doorstep. Find information on PROONS delivery across Indonesia, shipping costs, tracking and delivery support.',
  '/terms-and-conditions': 'The details behind your order. Everything to know about PROONS pricing, payment, customization, production, shipping and quality claims.',
  '/partner-benefits': 'Good work starts with a good partnership. Discover special pricing, personalized aprons, flexible orders and dedicated support with PROONS.',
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
    image: `${siteUrl}/og/proons-logo.jpg`,
    imageAlt: 'PROONS logo in red on a white background',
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
