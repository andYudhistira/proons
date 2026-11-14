import React, { useLayoutEffect, useRef } from 'react';
import { collections, materials, productColorOrder } from '../materials';
import { productPhotos } from '../productAssets';
import ProductPhoto from './ProductPhoto';

export default function ProductsIndex({ volume = false }) {
  const heading = useRef(null);
  useLayoutEffect(() => { heading.current?.focus({ preventScroll: true }); }, [volume]);
  return <main className="products-index" lang="en" aria-labelledby="products-index-title">
    {volume && <nav className="product-breadcrumb" aria-label="Breadcrumb"><a href="#/products">Products</a><span aria-hidden="true">/</span><span>Vol. 1</span></nav>}
    <header className="products-index-heading">
      <h1 ref={heading} id="products-index-title" tabIndex={-1}>{volume ? 'Vol. 1' : 'Products'}</h1>
    </header>
    {volume ? <div className="volume-product-grid">{productColorOrder.map(id => {
      const product = collections.find(item => item.id === id);
      return <a href={`#/products/${id}`} className="volume-product-card" key={id}>
        <div className="volume-product-photo"><ProductPhoto photo={productPhotos(product)[0]} label={product.label}/><span className="volume-view">View product ↗</span></div>
        <div className="volume-product-title"><h2>{product.label}</h2><span aria-hidden="true">↗</span></div><p>{product.price}</p>
      </a>;
    })}</div> : <div className="product-entry-grid">
      <a href="#/products/vol-1" className="product-entry">
        <div className="product-entry-art entry-models" aria-hidden="true">{productColorOrder.map((id, index) => <img key={id} src={materials.find(item => item.collectionId === id && item.pose === index + 1).image} alt=""/>)}</div>
        <div className="product-entry-label"><h2>Vol. 1</h2><span aria-hidden="true">↗</span></div><p>Our first collection, in three signature colors.</p>
      </a>
      <article className="product-entry entry-upcoming" aria-labelledby="vol-two-title">
        <div className="product-entry-art entry-next"><img src="/assets/SUPERGRAPHIC-SWIRL-1.png" alt="" aria-hidden="true"/><span>Something’s<br/>cooking.</span></div>
        <div className="product-entry-label"><h2 id="vol-two-title">Vol. 2</h2><span className="coming-soon-badge">Coming soon</span></div><p>A new chapter is on its way. Stay curious.</p>
      </article>
      <a href="#/products/custom-made" className="product-entry">
        <div className="product-entry-art entry-custom"><img src="/about/features/portability.jpg" alt="A close-up of apron straps being tied"/><span>Made<br/>for you.</span></div>
        <div className="product-entry-label"><h2>Custom Made</h2><span aria-hidden="true">↗</span></div><p>Your team, your colors, your kind of work.</p>
      </a>
    </div>}
    {volume && <div className="volume-custom-note"><p>Looking for something of your own?</p><a href="#/products/custom-made">Let’s make it custom <span aria-hidden="true">↗</span></a></div>}
  </main>;
}
