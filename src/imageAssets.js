import images from 'virtual:proons-images';

// Discover supplied photo slots without bundling the full-resolution originals.
export function photoUrls(directory) {
  const prefix = `/${directory}/`;
  return Object.fromEntries(Object.keys(images).filter(url => url.startsWith(prefix)).map(url => [
    url.slice(prefix.length).replace(/\.[^.]+$/, ''), url,
  ]));
}
