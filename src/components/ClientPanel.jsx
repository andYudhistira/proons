import useModalMotion from '../useModalMotion';
import React, { useLayoutEffect, useRef } from 'react';
import MediaPhoto from './MediaPhoto';
import { clientPhotos } from '../mediaAssets';
export default function ClientPanel({ client, onClose }) {
  const dialog=useRef(null);
  const close=useModalMotion(dialog,onClose,true);
  useLayoutEffect(()=>{const el=dialog.current;el.showModal();return()=>el.close();},[]);
  return <dialog className="client-dialog" ref={dialog} aria-labelledby="client-title" onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===e.currentTarget)close();}}>
    <div className="client-panel-content">
      <div className="client-panel-top"><span>PORTFOLIO / OUR CLIENTS</span><button className="close" aria-label="Close client portfolio" onClick={close}>×</button></div>
      <h2 id="client-title">{client.name}</h2>
      <div className="client-photo-grid">{clientPhotos(client).map((photo,index)=><MediaPhoto key={photo.slot} photo={photo} sizes="(max-width: 650px) 85vw, 480px" loading={index<2?'eager':'lazy'}/>)}</div>
    </div>
  </dialog>;
}
