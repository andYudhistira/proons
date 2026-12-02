import ResponsiveImage from './ResponsiveImage';
import useModalMotion from '../useModalMotion';
import React from 'react';
import { useLayoutEffect, useRef } from 'react';
export default function DetailPanel({ material, onClose, title, contact }) {
 const dialog=useRef(null);
  const close=useModalMotion(dialog,onClose);
 useLayoutEffect(() => {
  const el=dialog.current; el.focus();
  const handle=e=> {if(e.key==='Escape')close(); if(e.key==='Tab'){const list=[...el.querySelectorAll('button, a[href], input, [tabindex="0"]')];const first=list[0],last=list.at(-1);if(e.shiftKey&&(document.activeElement===first||document.activeElement===el)){e.preventDefault();last?.focus();}else if(!e.shiftKey&&(document.activeElement===last||document.activeElement===el)){e.preventDefault();first?.focus();}}};
  document.addEventListener('keydown',handle);return()=>document.removeEventListener('keydown',handle);
 },[close]);
 return <div className="modal-layer"><div className="backdrop" onClick={close}/><section className={`detail ${!material?'soon':''}`} ref={dialog} role="dialog" aria-modal="true" aria-labelledby="detail-title" tabIndex={-1}><div className="panel-top"><span>{material?'COLLECTIONS':title}</span><button className="close" onClick={close} aria-label="Close panel">×</button></div>{material ? <><div className="detail-image"><ResponsiveImage src={material.image} sizes="(max-width: 650px) 90vw, 600px" loading="eager" alt={material.label}/></div><div className="detail-copy"><p className="eyebrow">PROONS / COLLECTION</p><h1 id="detail-title">{material.label}</h1><dl><div><dt>Color</dt><dd>{material.label}</dd></div>{Object.entries(material.metadata).map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl><p className="metadata-note">{material.description || 'Coming Soon'}</p></div><div className="panel-foot">A closer look. A new possibility.<span>↗</span></div></> : contact ? <div className="contact-copy"><p className="eyebrow">CONTACT PROONS</p><h1 id="detail-title">Let’s talk</h1><div className="contact-options"><a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer"><span><strong>WhatsApp</strong><span>{contact.whatsapp}</span></span><span aria-hidden="true">↗</span></a><a href={contact.emailUrl}><span><strong>Email</strong><span>{contact.email}</span></span><span aria-hidden="true">↗</span></a><a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer"><span><strong>Instagram</strong><span>{contact.instagram}</span></span><span aria-hidden="true">↗</span></a></div></div> : <div className="soon-copy"><p className="eyebrow">{title}</p><h1 id="detail-title">Coming soon</h1><p>See you here, soon.</p></div>}</section></div>;
}
