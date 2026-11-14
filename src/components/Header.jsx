import React, { useEffect, useRef, useState } from 'react';
import { logo } from '../materials';
export default function Header({ onProducts, onHome, onAbout, onMedia, onContact, page }) {
  const [menu, setMenu] = useState(false);
  const header = useRef(null), toggle = useRef(null);
  useEffect(() => {
    if (!menu) return;
    const key = e => { if (e.key === 'Escape') { setMenu(false); toggle.current?.focus(); } };
    const outside = e => { if (!header.current?.contains(e.target)) setMenu(false); };
    document.addEventListener('keydown', key);
    document.addEventListener('pointerdown', outside);
    return () => { document.removeEventListener('keydown', key); document.removeEventListener('pointerdown', outside); };
  }, [menu]);
  const select = action => { setMenu(false); action(); };
  return <header ref={header} className="header landing-header">
    <button ref={toggle} className="menu-toggle" aria-expanded={menu} aria-controls="navigation" onClick={() => setMenu(!menu)}>{menu ? 'Close −' : 'Menu +'}</button>
    <nav id="navigation" className={`primary-nav${menu ? ' open' : ''}`} aria-label="Main navigation">
      <button className="nav-about" aria-current={page === 'about' ? 'page' : undefined} onClick={() => select(onAbout)}>About</button>
      <button className="nav-products" aria-current={page === 'products' ? 'page' : undefined} onClick={() => select(onProducts)}>Products</button>
      <button className="brand" onClick={() => select(onHome)} aria-label="PROONS — back to collections"><img src={logo} alt="PROONS" draggable="false"/></button>
      <button className="nav-media" aria-current={page === 'media' ? 'page' : undefined} onClick={() => select(onMedia)}>Media</button>
      <button className="nav-contacts" onClick={e => {const target=menu?toggle.current:e.currentTarget;select(()=>onContact(target));}}>Contacts</button>
    </nav>
  </header>;
}
