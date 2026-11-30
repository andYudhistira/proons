import React, { useLayoutEffect, useRef } from 'react';
import { mediaUpdates } from '../mediaContent';
import EventGallery from './EventGallery';
import ClientGallery from './ClientGallery';

function EventParagraph({ text }) {
  return <p>{text.split(/(\*\*[^*]+\*\*)/g).map((part,index) =>
    part.startsWith('**') ? <strong key={index}>{part.slice(2,-2)}</strong> : part
  )}</p>;
}

export default function MediaPage({ disabled, onClient }) {
  const heading=useRef(null),clients=useRef(null);
  useLayoutEffect(()=>{heading.current?.focus({preventScroll:true});},[]);
  return <main className="media-page" aria-labelledby="media-heading">
    {mediaUpdates.map((update,index)=><article className="media-update" key={update.id}>
      <header className="media-update-heading">{update.year && <p className="media-eyebrow">MEDIA / {update.year}</p>}<h1 id={index===0?'media-heading':undefined} tabIndex={index===0?-1:undefined} ref={index===0?heading:undefined}>{update.title}</h1>{(update.category || update.year) && <p className="media-update-meta">{update.category}{update.year && <span>{update.year}</span>}</p>}</header>
      <EventGallery event={update} priority={index === 0}/>
      {update.paragraphs.length > 0 && <div className="media-update-description">
        <div className="media-update-copy">{update.paragraphs.map(p=><EventParagraph key={p} text={p}/>)}</div>
      </div>}
      {index===mediaUpdates.length-1&&<button className="media-next" onClick={()=>{clients.current?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});clients.current?.focus({preventScroll:true});}}>Portfolio / Our clients <span aria-hidden="true">↓</span></button>}
    </article>)}
    <section className="media-clients" ref={clients} tabIndex={-1} aria-labelledby="clients-heading">
      <div className="media-clients-heading"><p className="media-eyebrow">PORTFOLIO</p><h2 id="clients-heading">Proons On</h2></div>
      <ClientGallery disabled={disabled} onOpen={onClient}/>
    </section>
  </main>;
}
