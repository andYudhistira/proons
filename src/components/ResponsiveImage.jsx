import React from 'react';
import images from 'virtual:proons-images';

export default function ResponsiveImage({ src, sizes = '100vw', loading = 'lazy', decoding = 'async', ...props }) {
  const image = images[decodeURIComponent(src?.split('?')[0] || '')];
  const fallback = image?.variants.find(variant => variant.width >= 960) || image?.variants.at(-1);
  return <img {...props} src={fallback?.src || src}
    srcSet={image?.variants.map(variant => `${variant.src} ${variant.width}w`).join(', ')}
    sizes={image ? sizes : undefined} width={image?.width} height={image?.height}
    loading={loading} decoding={decoding}/>;
}
