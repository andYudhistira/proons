import React, { useState } from 'react';
import { mediaPhotoUrls } from '../mediaAssets';
import ResponsiveImage from './ResponsiveImage';
export default function MediaPhoto({ photo, className = '', loading = 'lazy', sizes = '(max-width: 650px) 92vw, 45vw', fetchPriority }) {
  const src=mediaPhotoUrls[photo.slot] || mediaPhotoUrls[photo.fallbackSlot];
  const [failed,setFailed]=useState(null);
  const available=src && failed!==src;
  return <div className={`media-photo ${available?'has-photo':'is-placeholder'} ${className}`}>
    {available ? <ResponsiveImage src={src} sizes={sizes} alt={photo.alt} loading={loading} fetchPriority={fetchPriority} onError={()=>setFailed(src)}/> :
      <div className="media-placeholder" role="img" aria-label={`Photo placeholder: ${photo.alt}`}>
        <span aria-hidden="true">↗</span><span>{photo.label}</span><small>PHOTO COMING SOON</small>
      </div>}
  </div>;
}
