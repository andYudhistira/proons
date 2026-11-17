import React, { useState } from 'react';
import ResponsiveImage from './ResponsiveImage';
import { photoUrls } from '../imageAssets';
const urls = photoUrls('about');
export default function AboutPhoto({ photo, className = '', loading = 'lazy', sizes = '(max-width: 650px) 86vw, 45vw', fetchPriority }) {
  const src = urls[photo.slot];
  const [failed, setFailed] = useState(null);
  const available = src && failed !== src;
  return <div className={`about-photo ${available ? 'has-photo' : 'is-placeholder'} ${className}`}>
    {available ? <ResponsiveImage src={src} sizes={sizes} loading={loading} fetchPriority={fetchPriority} alt={photo.alt} style={{objectPosition:photo.position}} onError={() => setFailed(src)}/> :
      <div className="about-placeholder" role="img" aria-label={`Photo placeholder: ${photo.alt}`}>
        <span className="placeholder-mark" aria-hidden="true">↗</span>
        <span className="placeholder-label">{photo.label}</span>
        <span className="placeholder-caption">PHOTO COMING SOON</span>
      </div>}
  </div>;
}
