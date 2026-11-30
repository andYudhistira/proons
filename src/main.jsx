import React, { Suspense, lazy, useState, useMemo, useRef, useCallback, useEffect, useLayoutEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import Header from './components/Header';
import SiteFooter from './components/SiteFooter';
import AboutPage from './components/AboutPage';
import MediaPage from './components/MediaPage';
import ProductPage from './components/ProductPage';
import ProductsIndex from './components/ProductsIndex';
import CustomMadePage from './components/CustomMadePage';
import { createCustomDraft } from './customOrder';
import FaqPage from './components/FaqPage';
import InformationPage from './components/InformationPage';
import { informationPages } from './informationContent';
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
import './productsIndex.css';
import './customMade.css';
import './productPreview.css';
import './faq.css';
import './information.css';
import './footer.css';
import './typography.css';
import './motion.css';
import './cursor.css';

const LoadingScreen = lazy(() => import('./components/LoadingScreen'));

const currentRoute = () => {
  const [path,id] = location.hash.replace(/^#\/?/, '').split('/');
  if (path === 'products') {
    if (id === 'vol-1') return {page:'products',view:'collection'};
    if (id === 'custom-made') return {page:'products',view:'custom'};
    if (collections.some(product=>product.id===id)) return {page:'products',view:'detail',productId:id};
    return {page:'products',view:'index'};
  }
  if (Object.hasOwn(informationPages, path)) return {page:'information',documentId:path};
  return {page: ['about','media','faq'].includes(path)?path:'home'};
};

function App() {
  const [loading, setLoading] = useState(() => document.documentElement.dataset.intro === 'loading');
  const finishLoading = useCallback(() => {
    document.documentElement.dataset.intro = 'done';
    document.getElementById('boot-loader')?.remove();
    setLoading(false);
  }, []);
  const [route, setRoute] = useState(currentRoute);
  const page = route.page;
  const [query, setQuery] = useState('');
  const [soon, setSoon] = useState('');
  const [selectedClient, setSelectedClient] = useState(null);
  const [previewProduct, setPreviewProduct] = useState(null);
  const [reset, setReset] = useState(0);
  const [customDraft, setCustomDraft] = useState(createCustomDraft);
  const [customStep, setCustomStep] = useState(0);
  const origin = useRef(null);
  const pageTransition = useRef(null);
  const previousRoute = useRef(route);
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
    return () => {
      window.removeEventListener('hashchange', updatePage);
      pageTransition.current?.skipTransition();
    };
  }, []);
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.title = page === 'information' ? `${informationPages[route.documentId].title} — PROONS` : page === 'products' ? `${route.view === 'detail' ? collections.find(product=>product.id===route.productId).label : {index:'Products',collection:'Vol. 1',custom:'Custom Made'}[route.view]} — PROONS` : ({about:'About — PROONS',media:'Media — PROONS',faq:'FAQs — PROONS'}[page] || 'PROONS');
    const changed = previousRoute.current !== route;
    previousRoute.current = route;
    if (changed && !document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const content = document.querySelector('.site > main, .landing-content');
      const animation = content?.animate([
        {opacity:0,transform:'translateY(5px)'},
        {opacity:1,transform:'none'},
      ], {duration:280,easing:'cubic-bezier(.22,1,.36,1)'});
      return () => animation?.cancel();
    }
  }, [page, route.view, route.productId, route.documentId]);
  useLayoutEffect(() => {
    const controls = document.querySelector('.home-site .landing-controls');
    if (!controls) return;
    const measure = () => controls.parentElement.style.setProperty('--landing-controls-height', `${controls.getBoundingClientRect().height}px`);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(controls);
    return () => observer.disconnect();
  }, [page]);
  useLayoutEffect(() => {
    if (page !== 'home') return;
    const home = document.querySelector('.home-site');
    const viewport = window.visualViewport;
    const updateFooter = () => document.documentElement.classList.toggle('home-at-top', window.scrollY <= 1);
    const measure = () => {
      // Safari's visual viewport excludes its expanding/collapsing toolbars.
      if (viewport && Math.abs(viewport.scale - 1) > .01) return;
      home.style.setProperty('--home-viewport-height', `${Math.ceil(viewport?.height || innerHeight)}px`);
      updateFooter();
    };
    measure();
    viewport?.addEventListener('resize', measure);
    window.addEventListener('resize', measure);
    window.addEventListener('pageshow', measure);
    window.addEventListener('scroll', updateFooter, { passive: true });
    return () => {
      viewport?.removeEventListener('resize', measure);
      window.removeEventListener('resize', measure);
      window.removeEventListener('pageshow', measure);
      window.removeEventListener('scroll', updateFooter);
      document.documentElement.classList.remove('home-at-top');
    };
  }, [page]);
  useEffect(() => {
    if (!modal && !loading) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [modal, loading]);
  useEffect(() => {
    if (loading || page !== 'home') return;
    // Reset after the intro releases body overflow; Safari can restore old scroll here.
    const frame = requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    return () => cancelAnimationFrame(frame);
  }, [loading, page]);

  const close = useCallback(() => {
    // Remove inert before returning keyboard focus after the exit animation.
    flushSync(() => {
      setSoon('');
      setSelectedClient(null);
      setPreviewProduct(null);
    });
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
  const openInformation = id => {
    if (page === 'information' && route.documentId === id) window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    else location.hash = `/${id}`;
  };
  const openProduct = (id = 'sage-berry') => {
    setPreviewProduct(null);
    location.hash = `/products/${id}`;
  };
  const openProducts = () => {
    if (page === 'products' && route.view === 'index') window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    else location.hash = '/products';
  };
  const resetGallery = () => {
    setQuery('');
    setReset(n => n + 1);
    if (page !== 'home') location.hash = '/';
    else window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  };

  return <>
    <div className={`site ${page}-site`} inert={modal || loading ? true : undefined} aria-busy={loading || undefined}>
      <Header page={page} query={query} onQueryChange={setQuery} onAbout={openAbout} onProducts={openProducts} onHome={resetGallery} onMedia={openMedia} onContact={openContact}/>
      {page === 'home' && <div className="landing-content">
        <Gallery items={items} reset={reset} disabled={modal || loading || page !== 'home'} onOpen={(material,target)=>{origin.current=target;setPreviewProduct({product:collections.find(product=>product.id===material.collectionId),initialPhoto:material.pose-1});}}/>
        <div className="landing-controls" role="group" aria-label="Gallery controls">
          <div className="hint"><span className="drag-icon">✥</span><span>Drag to explore <b>·</b> Scroll to zoom <b>·</b> Click to view</span></div>
          <button className="footer-scroll-link" aria-label="Explore footer" onClick={()=>document.getElementById('site-footer')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}>More ↓</button>
          <button className="contact-trigger" aria-label="Contact us" onClick={e => openContact(e.currentTarget)}>
            <span className="contact-label">Contact us</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-8 8H5l-4 3 1.5-6A8 8 0 1 1 20 11.5Z"/><path d="M7 10h8M7 14h5"/></svg>
          </button>
        </div>
        <div className="sr-only" role="status">{new Set(items.map(m => m.collectionId)).size} colors found</div>
      </div>}
      {page === 'faq' && <FaqPage onContact={openContact}/>}
      {page === 'information' && <InformationPage pageId={route.documentId}/>}
      {page === 'about' && <AboutPage onProducts={openProducts} onContact={openContact}/>}
      {page === 'products' && route.view === 'index' && <ProductsIndex/>}
      {page === 'products' && route.view === 'collection' && <ProductsIndex volume/>}
      {page === 'products' && route.view === 'custom' && <CustomMadePage draft={customDraft} setDraft={setCustomDraft} step={customStep} setStep={setCustomStep}/>}
      {page === 'products' && route.view === 'detail' && <ProductPage key={route.productId} productId={route.productId} onVariant={openProduct}/>}
      {page === 'media' && <MediaPage disabled={modal || loading} onClient={(client,target)=>{origin.current=target;setSelectedClient(client);}}/>}
    </div>
    <div className="site-footer-shell" inert={modal || loading?true:undefined}><SiteFooter onHome={resetGallery} onAbout={openAbout} onProducts={openProducts} onMedia={openMedia} onFaq={openFaq} onContact={openContact} onInformation={openInformation} activeInformationId={route.documentId}/></div>
    {loading && <Suspense fallback={null}><LoadingScreen onComplete={finishLoading}/></Suspense>}
    {soon && <DetailPanel title={soon} contact={soon === 'Contacts' ? contact : null} onClose={close}/>}
    {previewProduct && <ProductPreview product={previewProduct.product} initialPhoto={previewProduct.initialPhoto} onClose={close} onDetails={openProduct}/>}
    {selectedClient && <ClientPanel client={selectedClient} onClose={close}/>}
  </>;
}
if (document.documentElement.dataset.intro !== 'loading') document.getElementById('boot-loader')?.remove();
createRoot(document.getElementById('root')).render(<App/>);
