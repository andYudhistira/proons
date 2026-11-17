import useModalMotion from '../useModalMotion';
import React, { useLayoutEffect, useRef, useState } from 'react';
import { materials } from '../materials';
import ProductPhoto from './ProductPhoto';
export default function ProductPreview({ product, initialPhoto = 0, onClose, onDetails }) {
  const dialog=useRef(null), swipe=useRef(null);
  const close=useModalMotion(dialog,onClose);
  const photos=materials.filter(material=>material.collectionId===product.id).map(material=>({slot:material.id,src:material.image,alt:`${product.label} — model pose ${material.pose}`}));
  const [active,setActive]=useState(()=>Math.min(initialPhoto,photos.length-1));
  const move=delta=>setActive(index=>(index+delta+photos.length)%photos.length);
  useLayoutEffect(()=>{const el=dialog.current;el.showModal();return()=>el.close();},[]);
  return <dialog ref={dialog} className="product-preview" aria-labelledby="preview-title" onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===e.currentTarget)close();}} onKeyDown={e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1);}
  }}>
    <div className="preview-content">
      <div className="preview-top"><span>COLLECTIONS / {product.edition}</span><button className="close" aria-label="Close product preview" onClick={close}>×</button></div>
      <div className="preview-title"><h2 id="preview-title">{product.label}</h2><p>{product.price}</p></div>
      <div className="preview-photo" role="group" aria-roledescription="carousel" aria-label={`${product.label} model photos`} onDragStart={e=>e.preventDefault()} onPointerDown={e=>{if(e.isPrimary)swipe.current={x:e.clientX,y:e.clientY};}} onPointerUp={e=>{
        const start=swipe.current;swipe.current=null;if(!start)return;
        const dx=e.clientX-start.x,dy=e.clientY-start.y;
        if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.2)move(dx<0?1:-1);
      }} onPointerCancel={()=>{swipe.current=null;}}>
        <ProductPhoto key={photos[active].slot} photo={photos[active]} label={product.label} sizes="(max-width: 650px) 90vw, 600px" fetchPriority="high"/>
      </div>
      <div className="preview-controls"><button aria-label="Previous photo" onClick={()=>move(-1)}>←</button><span role="status" aria-live="polite" aria-atomic="true">{String(active+1).padStart(2,'0')} <span>/ {String(photos.length).padStart(2,'0')}</span></span><button aria-label="Next photo" onClick={()=>move(1)}>→</button></div>
      <div className="preview-thumbnails" role="group" aria-label="Choose preview photo">{photos.map((photo,index)=><button key={photo.slot} aria-label={`Show ${product.label} photo ${index+1}`} aria-pressed={active===index} className={active===index?'is-active':''} onClick={()=>setActive(index)}><ProductPhoto photo={photo} label={product.label} sizes="80px" loading="lazy"/></button>)}</div>
      <a className="preview-details-link" href={`#/products/${product.id}`} onClick={e=>{e.preventDefault();onDetails(product.id);}}>View product details <span aria-hidden="true">↗</span></a>
    </div>
  </dialog>;
}
