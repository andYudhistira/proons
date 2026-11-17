import images from 'virtual:proons-images';

// SVG <image> elements also need a generated URL; they cannot use an HTML srcset.
export function imageSource(src, width = 960) {
  const variants = images[src]?.variants;
  return (variants?.find(variant => variant.width >= width) || variants?.at(-1))?.src || src;
}

// Discover supplied photo slots without bundling the full-resolution originals.
export function photoUrls(directory) {
  const prefix = `/${directory}/`;
  return Object.fromEntries(Object.keys(images).filter(url => url.startsWith(prefix)).map(url => [
    url.slice(prefix.length).replace(/\.[^.]+$/, ''), url,
  ]));
}
