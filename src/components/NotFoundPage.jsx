import React from 'react';

export default function NotFoundPage() {
  return <main className="products-index" aria-labelledby="not-found-heading">
    <header className="products-index-heading"><h1 id="not-found-heading">Page not found</h1></header>
    <p>This page could not be found.</p>
    <div className="volume-custom-note"><a href="/">Back to home</a><a href="/products">Browse products</a></div>
  </main>;
}
