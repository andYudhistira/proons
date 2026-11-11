import React, { useState, useMemo, useRef, useCallback } from 'react';
import { createRoot } from 'react-dom/client';
import Header from './components/Header';
import Gallery from './components/Gallery';
import DetailPanel from './components/DetailPanel';
import { materials } from './materials';
import './styles.css';
import './brand.css';
function App(){
 const [query,setQuery]=useState(''),[selected,setSelected]=useState(null),[soon,setSoon]=useState(''),[reset,setReset]=useState(0);const origin=useRef(null);
 const items=useMemo(()=>materials.filter(m=>[m.label,m.code,m.color].join(' ').toLowerCase().includes(query.trim().toLowerCase())),[query]);
 const close=useCallback(()=>{setSelected(null);setSoon('');requestAnimationFrame(()=>{if(origin.current){origin.current.dataset.restoring='true';origin.current.focus({preventScroll:true});delete origin.current.dataset.restoring;}});},[]);
 const modal=!!selected||!!soon;
 return <><div className="site" inert={modal?true:undefined}><Header query={query} setQuery={setQuery} onProducts={()=>{setQuery('');setReset(n=>n+1);}} onSoon={title=>{origin.current=document.activeElement;setSoon(title);}}/><div className="collection-heading"><div><span className="status-dot"/>COLLECTIONS</div><span>{new Set(items.map(m=>m.collectionId)).size} COLOR TO EXPLORE</span></div><Gallery items={items} reset={reset} disabled={modal} onOpen={(material,target)=>{origin.current=target;setSelected(material);}}/><footer><div className="hint"><span className="drag-icon">✥</span><span>Drag to explore <b>·</b> Scroll to zoom <b>·</b> Click to view</span></div><span className="footer-right">PROONS COLLECTIONS<span>Made to be explored ↗</span></span></footer><div className="sr-only" role="status">{new Set(items.map(m=>m.collectionId)).size} warna ditemukan</div></div>{modal&&<DetailPanel material={selected} title={soon} onClose={close}/>}</>;
}
createRoot(document.getElementById('root')).render(<App/>);
