import React, { useState } from 'react';
// Vite discovers supplied photos at build time; missing slots never request a missing image.
const files = import.meta.glob('/public/about/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}', {
  eager: true, query: '?url', import: 'default',
});
const photoUrls = Object.fromEntries(Object.entries(files).map(([path, url]) => [
  path.replace('/public/about/', '').replace(/\.[^.]+$/, ''), url.replace(/^\/public\//, '/'),
]));
export default function AboutPhoto({ photo, className = '' }) {
  const src = photoUrls[photo.slot];
  const [failed, setFailed] = useState(null);
  const available = src && failed !== src;
  return <div className={`about-photo ${available ? 'has-photo' : 'is-placeholder'} ${className}`}>
    {available ? <img src={src} alt={photo.alt} style={{objectPosition:photo.position}} onError={() => setFailed(src)}/> :
      <div className="about-placeholder" role="img" aria-label={`Photo placeholder: ${photo.alt}`}>
        <span className="placeholder-mark" aria-hidden="true">↗</span>
        <span className="placeholder-label">{photo.label}</span>
        <span className="placeholder-caption">PHOTO COMING SOON</span>
      </div>}
  </div>;
}
