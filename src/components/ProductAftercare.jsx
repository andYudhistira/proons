import React from 'react';
import { aftercare } from '../productContent';
function CareIcon({ id }) {
  return <svg viewBox="0 0 64 56" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {id==='no-bleach'&&<><path d="M32 5 59 49H5Z"/><path d="M7 7 57 49M57 7 7 49"/></>}
    {id==='no-tumble'&&<><rect x="8" y="5" width="48" height="46"/><circle cx="32" cy="28" r="21"/><path d="M6 3 58 53M58 3 6 53"/></>}
    {id==='dry-clean'&&<circle cx="32" cy="28" r="23"/>}
    {id==='low-iron'&&<><path d="M17 5h30l13 43H4c2-18 9-28 23-28h25"/><circle cx="33" cy="35" r="2" fill="currentColor"/></>}
  </svg>;
}
export default function ProductAftercare() {
  return <div className="product-aftercare"><div className="care-symbols">{aftercare.symbols.map(symbol=><div key={symbol.id}><CareIcon id={symbol.id}/><span>{symbol.label}</span></div>)}</div><div className="care-instructions">{aftercare.instructions.map(item=><section key={item.title}><h3>{item.title}</h3><p>{item.text}</p></section>)}</div></div>;
}
