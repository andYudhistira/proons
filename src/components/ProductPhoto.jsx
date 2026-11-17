import React, { useState } from 'react';
import ResponsiveImage from './ResponsiveImage';
export default function ProductPhoto({ photo, label, sizes = '(max-width: 650px) 92vw, 45vw', loading = 'eager', fetchPriority }) {
  const [failed,setFailed]=useState(null);
  return photo.src&&failed!==photo.src ? <ResponsiveImage src={photo.src} sizes={sizes} loading={loading} fetchPriority={fetchPriority} alt={photo.alt} onError={()=>setFailed(photo.src)}/> :
    <span className="product-placeholder" role="img" aria-label={`Photo placeholder: ${photo.alt}`}><span aria-hidden="true">↗</span><span>{label}</span><small>PHOTO COMING SOON</small></span>;
}
