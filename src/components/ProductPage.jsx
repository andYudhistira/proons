import React, { useLayoutEffect, useRef, useState } from 'react';
import { collections, productColorOrder } from '../materials';
import { productPhotos } from '../productAssets';
import { productDetails } from '../productContent';
import { productOrderUrl } from '../siteConfig';
import ProductPhoto from './ProductPhoto';
import SizeGuide from './SizeGuide';
import ProductAftercare from './ProductAftercare';
import SmoothDetails from './SmoothDetails';
export default function ProductPage({ productId, onVariant }) {
  const product=collections.find(p=>p.id===productId)||collections.find(p=>p.id==='sage-berry');
  const photos=productPhotos(product);
  const [activePhoto,setActivePhoto]=useState(0);
  const heading=useRef(null);
  useLayoutEffect(()=>{heading.current?.focus({preventScroll:true});},[]);
  return <main className="product-page" aria-labelledby="product-heading">
    <div className="product-layout">
      <div className="product-visual">
        <div className="product-photo-main"><ProductPhoto key={photos[activePhoto].slot} photo={photos[activePhoto]} label={product.label} fetchPriority="high"/></div>
        <div className="product-thumbnails" role="group" aria-label={`${product.label} product photos`}>{photos.map((photo,index)=><button key={photo.slot} className={index===activePhoto?'is-active':''} aria-pressed={index===activePhoto} aria-label={`View ${product.label} photo ${index+1}`} onClick={()=>setActivePhoto(index)}><ProductPhoto photo={photo} label={product.label} sizes="90px" loading="lazy"/></button>)}</div>
      </div>
      <section className="product-info" aria-label="Product information">
        <nav className="product-breadcrumb" aria-label="Breadcrumb"><a href="#/products">Products</a><span aria-hidden="true">/</span><a href="#/products/vol-1">Vol. 1</a><span aria-hidden="true">/</span><span>{product.label}</span></nav>
        <p className="product-edition">{product.edition}</p>
        <h1 id="product-heading" ref={heading} tabIndex={-1}>{product.label}</h1>
        <p className="product-price">{product.price}</p>
        <div className="product-colors" role="group" aria-label="Choose color">{productColorOrder.map(id=>{
          const color=collections.find(p=>p.id===id);
          return <button key={id} aria-label={`Select ${color.label}`} aria-pressed={id===product.id} title={color.label} style={{'--color-body':color.chip.body,'--color-trim':color.chip.trim}} onClick={()=>{if(id!==product.id)onVariant(id);}}><span aria-hidden="true"/></button>;
        })}</div>
        <div className="product-description">{product.description.split('\n\n').map(text=><p key={text}>{text}</p>)}</div>
        <a className="product-order-link" href={productOrderUrl(product.label)} target="_blank" rel="noopener noreferrer" aria-label={`Order ${product.label} via WhatsApp`}>Order via WhatsApp <span aria-hidden="true">↗</span></a>
        <div className="product-accordions">
          <SmoothDetails><summary>Details<span aria-hidden="true"/></summary><div className="product-accordion-content product-specifications">{productDetails.map(text=><p key={text}>{text}</p>)}</div></SmoothDetails>
          <SmoothDetails><summary>Size Guide<span aria-hidden="true"/></summary><div className="product-accordion-content"><SizeGuide/></div></SmoothDetails>
          <SmoothDetails><summary>Aftercare<span aria-hidden="true"/></summary><div className="product-accordion-content"><ProductAftercare/></div></SmoothDetails>
        </div>
      </section>
    </div>
  </main>;
}
