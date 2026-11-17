import React, { useEffect, useRef, useState } from 'react';
import { logo } from '../materials';
import ResponsiveImage from './ResponsiveImage';
export default function Header({ onProducts, onHome, onAbout, onMedia, onContact, page, query, onQueryChange }) {
  const [menu, setMenu] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const header = useRef(null), toggle = useRef(null);
  const search = useRef(null), searchToggle = useRef(null), searchInput = useRef(null);
  useEffect(() => { setSearchOpen(false); setMenu(false); }, [page]);
  useEffect(() => {
    if (!searchOpen) return;
    searchInput.current?.focus({ preventScroll: true });
    const key = event => {
      if (event.key === 'Escape') { event.preventDefault(); setSearchOpen(false); searchToggle.current?.focus(); }
    };
    const outside = event => { if (!search.current?.contains(event.target)) setSearchOpen(false); };
    const focusOutside = event => { if (!search.current?.contains(event.target)) setSearchOpen(false); };
    document.addEventListener('keydown', key);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', focusOutside);
    return () => {
      document.removeEventListener('keydown', key);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', focusOutside);
    };
  }, [searchOpen]);
  useEffect(() => {
    if (!menu) return;
    const key = e => { if (e.key === 'Escape') { setMenu(false); toggle.current?.focus(); } };
    const outside = e => { if (!header.current?.contains(e.target)) setMenu(false); };
    document.addEventListener('keydown', key);
    document.addEventListener('pointerdown', outside);
    return () => { document.removeEventListener('keydown', key); document.removeEventListener('pointerdown', outside); };
  }, [menu]);
  const select = action => { setMenu(false); action(); };
  return <header ref={header} className={`header landing-header${menu ? ' menu-open' : ''}`}>
    <button ref={toggle} className="menu-toggle" aria-expanded={menu} aria-controls="navigation" onClick={() => {setSearchOpen(false);setMenu(!menu);}}>{menu ? 'Close −' : 'Menu +'}</button>
    <nav id="navigation" className={`primary-nav${menu ? ' open' : ''}`} aria-label="Main navigation">
      <button className="nav-about" aria-current={page === 'about' ? 'page' : undefined} onClick={() => select(onAbout)}>About</button>
      <button className="nav-products" aria-current={page === 'products' ? 'page' : undefined} onClick={() => select(onProducts)}>Products</button>
      <button className="brand" onClick={() => select(onHome)} aria-label="PROONS — back to collections"><ResponsiveImage src={logo} sizes="180px" loading="eager" fetchPriority="high" alt="PROONS" draggable="false"/></button>
      <button className="nav-media" aria-current={page === 'media' ? 'page' : undefined} onClick={() => select(onMedia)}>Media</button>
      <div className="nav-actions">
        <button className="nav-contacts" onClick={e => {const target=menu?toggle.current:e.currentTarget;select(()=>onContact(target));}}>Contacts</button>
        {page === 'home' && <div ref={search} className="header-search">
          <button ref={searchToggle} className="header-search-toggle" type="button" aria-label="Search collections" aria-expanded={searchOpen} aria-controls={searchOpen?'collection-search':undefined} data-active={query.trim()?true:undefined} onClick={()=>{setMenu(false);setSearchOpen(!searchOpen);}}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg>
          </button>
          {searchOpen && <form id="collection-search" className="header-search-panel" role="search" aria-label="Collection search" onSubmit={event=>{event.preventDefault();setSearchOpen(false);searchToggle.current?.focus();}}>
            <input ref={searchInput} type="text" aria-label="Search by color" placeholder="Search by color…" value={query} onChange={event=>onQueryChange(event.target.value)} autoComplete="off"/>
            {query && <button type="button" className="header-search-clear" aria-label="Clear search" onClick={()=>{onQueryChange('');searchInput.current?.focus();}}>×</button>}
          </form>}
        </div>}
      </div>
    </nav>
  </header>;
}
