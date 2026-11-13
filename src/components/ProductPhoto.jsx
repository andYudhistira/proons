import React, { useState } from 'react';
export default function ProductPhoto({ photo, label }) {
  const [failed,setFailed]=useState(null);
  return photo.src&&failed!==photo.src ? <img src={photo.src} alt={photo.alt} onError={()=>setFailed(photo.src)}/> :
    <span className="product-placeholder" role="img" aria-label={`Photo placeholder: ${photo.alt}`}><span aria-hidden="true">↗</span><span>{label}</span><small>PHOTO COMING SOON</small></span>;
}
