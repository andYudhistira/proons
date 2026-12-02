import React, { useLayoutEffect, useRef } from 'react';
import { collections, materials, productColorOrder } from '../materials';
import { productCover } from '../productAssets';
import ProductPhoto from './ProductPhoto';
import ResponsiveImage from './ResponsiveImage';

export default function ProductsIndex({ volume = false }) {
  const heading = useRef(null);
  useLayoutEffect(() => { heading.current?.focus({ preventScroll: true }); }, [volume]);
  return <main className="products-index" lang="en" aria-labelledby="products-index-title">
    {volume && <nav className="product-breadcrumb" aria-label="Breadcrumb"><a href="/products">Products</a><span aria-hidden="true">/</span><span>Vol. 1</span></nav>}
    <header className="products-index-heading">
      <h1 ref={heading} id="products-index-title" className={volume ? undefined : 'products-entry-title'} tabIndex={-1}>{volume ? 'Vol. 1' : 'Products'}</h1>
    </header>
    {volume ? <div className="volume-product-grid">{productColorOrder.map(id => {
      const product = collections.find(item => item.id === id);
      return <a href={`/products/${id}`} className="volume-product-card" key={id}>
        <div className="volume-product-photo"><ProductPhoto photo={productCover(product)} label={product.label} sizes="(max-width: 650px) 92vw, 31vw" loading={id === productColorOrder[0] ? 'eager' : 'lazy'} fetchPriority={id === productColorOrder[0] ? 'high' : undefined}/><span className="volume-view">View product ↗</span></div>
        <div className="volume-product-title"><h2>{product.label}</h2><span aria-hidden="true">↗</span></div><p>{product.price}</p>
      </a>;
    })}</div> : <div className="product-entry-grid">
      <a href="/products/vol-1" className="product-entry">
        <div className="product-entry-art entry-models" aria-hidden="true">{productColorOrder.map((id, index) => <ResponsiveImage key={id} src={materials.find(item => item.collectionId === id && item.pose === index + 1).image} sizes="(max-width: 650px) 30vw, 11vw" loading="eager" alt=""/>)}</div>
        <div className="product-entry-label"><h2>Vol. 1</h2><span aria-hidden="true">↗</span></div><p>Our first collection, in three signature colors.</p>
      </a>
      <article className="product-entry">
        <div className="product-entry-art entry-coming-soon" aria-hidden="true"><ResponsiveImage src="/assets/SUPERGRAPHIC-SWIRL-2.png" sizes="240px" alt=""/><span>Something’s<br/>cooking.</span></div>
        <div className="product-entry-label"><h2>Vol. 2</h2><span className="product-coming-soon">Coming soon</span></div><p>A new chapter is on its way. Stay curious.</p>
      </article>
      <a href="/products/custom-made" className="product-entry">
        <div className="product-entry-art entry-custom"><ResponsiveImage src="/products/custom-made/cover.jpg" sizes="(max-width: 650px) 92vw, 31vw" alt="A close-up of a Truffle apron with green straps and a PROONS label"/><span>Made<br/>for you.</span></div>
        <div className="product-entry-label"><h2>Custom Made</h2><span aria-hidden="true">↗</span></div><p>Your team, your colors, your kind of work.</p>
      </a>
    </div>}
    {volume && <div className="volume-custom-note"><p>Looking for something of your own?</p><a href="/products/custom-made">Let’s make it custom <span aria-hidden="true">↗</span></a></div>}
  </main>;
}
