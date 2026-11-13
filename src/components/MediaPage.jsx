import React, { useLayoutEffect, useRef } from 'react';
import { mediaUpdates } from '../mediaContent';
import MediaPhoto from './MediaPhoto';
import ClientGallery from './ClientGallery';
export default function MediaPage({ disabled, onClient }) {
  const heading=useRef(null),clients=useRef(null);
  useLayoutEffect(()=>{heading.current?.focus({preventScroll:true});},[]);
  return <main className="media-page" aria-labelledby="media-heading">
    {mediaUpdates.map((update,index)=><article className="media-update" key={update.id}>
      <header className="media-update-heading"><p className="media-eyebrow">MEDIA / {update.year}</p><h1 id={index===0?'media-heading':undefined} tabIndex={index===0?-1:undefined} ref={index===0?heading:undefined}>{update.title}</h1><p className="media-update-meta">{update.category}<span>{update.year}</span></p></header>
      <div className="media-event-layout">
        <MediaPhoto className="event-poster" photo={update.photos[0]}/>
        <MediaPhoto className="event-venue" photo={update.photos[1]}/>
        <MediaPhoto className="event-kitchen" photo={update.photos[2]}/>
        <div className="media-update-copy">{update.paragraphs.map(p=><p key={p}>{p}</p>)}</div>
      </div>
      {index===mediaUpdates.length-1&&<button className="media-next" onClick={()=>{clients.current?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});clients.current?.focus({preventScroll:true});}}>Portfolio / Our clients <span aria-hidden="true">↓</span></button>}
    </article>)}
    <section className="media-clients" ref={clients} tabIndex={-1} aria-labelledby="clients-heading">
      <div className="media-clients-heading"><p className="media-eyebrow">PORTFOLIO</p><h2 id="clients-heading">Our clients</h2></div>
      <ClientGallery disabled={disabled} onOpen={onClient}/>
    </section>
  </main>;
}
