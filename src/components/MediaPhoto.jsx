import React, { useState } from 'react';
import { mediaPhotoUrls } from '../mediaAssets';
export default function MediaPhoto({ photo, className = '' }) {
  const src=mediaPhotoUrls[photo.slot] || mediaPhotoUrls[photo.fallbackSlot];
  const [failed,setFailed]=useState(null);
  const available=src && failed!==src;
  return <div className={`media-photo ${available?'has-photo':'is-placeholder'} ${className}`}>
    {available ? <img src={src} alt={photo.alt} onError={()=>setFailed(src)}/> :
      <div className="media-placeholder" role="img" aria-label={`Photo placeholder: ${photo.alt}`}>
        <span aria-hidden="true">↗</span><span>{photo.label}</span><small>PHOTO COMING SOON</small>
      </div>}
  </div>;
}
