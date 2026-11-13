import React from 'react';
export default function CollectionToolbar({ query, setQuery, count }) {
  return <div className="collection-heading collection-toolbar">
    <div><span className="status-dot"/>COLLECTIONS</div>
    <div className="search">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg>
      <input aria-label="Cari koleksi atau warna" placeholder="Search collections…" value={query} onChange={e => setQuery(e.target.value)}/>
      {query && <button onClick={() => setQuery('')} aria-label="Hapus pencarian">×</button>}
    </div>
    <span>{count} COLOR TO EXPLORE</span>
  </div>;
}
