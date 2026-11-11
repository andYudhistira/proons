import React from 'react';
import { useState } from 'react';
import { logo } from '../materials';
export default function Header({ query, setQuery, onProducts, onSoon }) {
  const [menu, setMenu] = useState(false);
  return <header className="header">
    <button className="brand" onClick={onProducts} aria-label="PROONS — kembali ke galeri"><img src={logo} alt="PROONS" draggable="false"/></button>
    <div className="search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg><input aria-label="Cari koleksi atau warna" placeholder="Search collections…" value={query} onChange={e => setQuery(e.target.value)}/>{query && <button onClick={() => setQuery('')} aria-label="Hapus pencarian">×</button>}<span className="search-mark">↵</span></div>
    <button className="menu-toggle" aria-expanded={menu} aria-controls="navigation" onClick={() => setMenu(!menu)}>{menu ? 'Close −' : 'Menu +'}</button>
    <nav id="navigation" className={menu ? 'open' : ''} aria-label="Navigasi utama">{['Our Story','Media','Products'].map(label => <button key={label} className={label === 'Products' ? 'active' : ''} onClick={() => { setMenu(false); label === 'Products' ? onProducts() : onSoon(label); }}>{label}{label === 'Products' && <span> ↗</span>}</button>)}</nav>
  </header>;
}
