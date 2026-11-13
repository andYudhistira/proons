import React, { useState, useMemo, useRef, useCallback, useEffect, useLayoutEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import Header from './components/Header';
import SiteFooter from './components/SiteFooter';
import CollectionToolbar from './components/CollectionToolbar';
import AboutPage from './components/AboutPage';
import MediaPage from './components/MediaPage';
import ProductPage from './components/ProductPage';
import FaqPage from './components/FaqPage';
import ProductPreview from './components/ProductPreview';
import ClientPanel from './components/ClientPanel';
import { contact } from './siteConfig';
import Gallery from './components/Gallery';
import DetailPanel from './components/DetailPanel';
import { materials, collections } from './materials';
import './styles.css';
import './brand.css';
import './landing.css';
import './about.css';
import './media.css';
import './product.css';
import './productPreview.css';
import './faq.css';
import './footer.css';
import './typography.css';
import './motion.css';

const currentRoute = () => {
  const [path,id] = location.hash.replace(/^#\/?/, '').split('/');
  if (path === 'products') return {page:'products',productId:collections.some(p=>p.id===id)?id:'sage-berry'};
  return {page: ['about','media','faq'].includes(path)?path:'home'};
};

function App() {
  const [route, setRoute] = useState(currentRoute);
  const page = route.page;
  const [query, setQuery] = useState('');
  const [soon, setSoon] = useState('');
  const [selectedClient, setSelectedClient] = useState(null);
  const [previewProduct, setPreviewProduct] = useState(null);
  const [reset, setReset] = useState(0);
  const origin = useRef(null);
  const pageTransition = useRef(null);
  const items = useMemo(() => materials.filter(m =>
    [m.label, m.code, m.color].join(' ').toLowerCase().includes(query.trim().toLowerCase())
  ), [query]);
  const modal = !!soon || !!selectedClient || !!previewProduct;

  useEffect(() => {
    const updatePage = () => {
      const commit = () => { setRoute(currentRoute()); setPreviewProduct(null); };
      pageTransition.current?.skipTransition();
      if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        pageTransition.current = document.startViewTransition(() => flushSync(commit));
        // Rapid navigation can skip a snapshot; the route update still completes.
        pageTransition.current.ready.catch(() => {});
      } else commit();
    };
    window.addEventListener('hashchange', updatePage);
    return () => { window.removeEventListener('hashchange', updatePage); pageTransition.current?.skipTransition(); };
  }, []);
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.title = page === 'products' ? `${collections.find(p=>p.id===route.productId).label} — PROONS` : ({about:'About — PROONS',media:'Media — PROONS',faq:'FAQ — PROONS'}[page] || 'PROONS');
    if (!document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const animation = document.querySelector('.site').animate([{opacity:0},{opacity:1}], {duration:300,easing:'ease-out'});
      return () => animation.cancel();
    }
  }, [page, route.productId]);
  useEffect(() => {
    if (!modal) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [modal]);

  const close = useCallback(() => {
    setSoon('');
    setSelectedClient(null);
    setPreviewProduct(null);
    requestAnimationFrame(() => {
      if (origin.current) {
        origin.current.dataset.restoring = 'true';
        origin.current.focus({ preventScroll: true });
        delete origin.current.dataset.restoring;
      }
    });
  }, []);
  const openSoon = (title, target = document.activeElement) => {
    origin.current = target;
    setSoon(title);
  };
  const openContact = (target = document.activeElement) => openSoon('Contacts', target);
  const openAbout = () => {
    if (page === 'about') window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    else location.hash = '/about';
  };
  const openMedia = () => {
    if (page === 'media') window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    else location.hash = '/media';
  };
  const openFaq = () => {
    if (page === 'faq') window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    else location.hash = '/faq';
  };
  const openProduct = (id = 'sage-berry') => {
    setPreviewProduct(null);
    location.hash = `/products/${id}`;
  };
  const resetGallery = () => {
    setQuery('');
    setReset(n => n + 1);
    if (page !== 'home') location.hash = '/';
    else window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  };

  return <>
    <div className={`site${page !== 'home' ? ` ${page}-site` : ''}`} inert={modal ? true : undefined}>
      <Header page={page} onAbout={openAbout} onProducts={()=>openProduct()} onHome={resetGallery} onMedia={openMedia} onContact={openContact}/>
      <div className="landing-content" hidden={page !== 'home'}>
        <CollectionToolbar query={query} setQuery={setQuery} count={new Set(items.map(m => m.collectionId)).size}/>
        <Gallery items={items} reset={reset} disabled={modal || page !== 'home'} onOpen={(material,target)=>{origin.current=target;setPreviewProduct({product:collections.find(product=>product.id===material.collectionId),initialPhoto:material.pose-1});}}/>
        <div className="landing-controls" role="group" aria-label="Gallery controls">
          <div className="hint"><span className="drag-icon">✥</span><span>Drag to explore <b>·</b> Scroll to zoom <b>·</b> Click to view</span></div>
          <button className="footer-scroll-link" aria-label="Explore footer" onClick={()=>document.getElementById('site-footer')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}>More ↓</button>
          <button className="contact-trigger" aria-label="Contact us" onClick={e => openContact(e.currentTarget)}>
            <span className="contact-label">Contact us<span>Let’s talk ↗</span></span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-8 8H5l-4 3 1.5-6A8 8 0 1 1 20 11.5Z"/><path d="M7 10h8M7 14h5"/></svg>
          </button>
        </div>
        <div className="sr-only" role="status">{new Set(items.map(m => m.collectionId)).size} warna ditemukan</div>
      </div>
      {page === 'faq' && <FaqPage onContact={openContact}/>}
      {page === 'about' && <AboutPage onProducts={()=>openProduct()} onContact={openContact}/>}
      {page === 'products' && <ProductPage key={route.productId} productId={route.productId} onVariant={openProduct}/>}
      {page === 'media' && <MediaPage disabled={modal} onClient={(client,target)=>{origin.current=target;setSelectedClient(client);}}/>}
    </div>
    <div className="site-footer-shell" inert={modal?true:undefined}><SiteFooter onHome={resetGallery} onAbout={openAbout} onProducts={()=>openProduct()} onMedia={openMedia} onFaq={openFaq} onContact={openContact} onSoon={openSoon}/></div>
    {soon && <DetailPanel title={soon} contact={soon === 'Contacts' ? contact : null} onClose={close}/>}
    {previewProduct && <ProductPreview product={previewProduct.product} initialPhoto={previewProduct.initialPhoto} onClose={close} onDetails={openProduct}/>}
    {selectedClient && <ClientPanel client={selectedClient} onClose={close}/>}
  </>;
}
createRoot(document.getElementById('root')).render(<App/>);
