import React, { useLayoutEffect, useRef } from 'react';
import { mediaUpdates } from '../mediaContent';
import EventGallery from './EventGallery';
import ClientGallery from './ClientGallery';
import HeroVideo from './HeroVideo';

function EventParagraph({ text }) {
  return <p>{text.split(/(\*\*[^*]+\*\*)/g).map((part,index) =>
    part.startsWith('**') ? <strong key={index}>{part.slice(2,-2)}</strong> : part
  )}</p>;
}

export default function MediaPage({ disabled, onClient }) {
  const heading=useRef(null),clients=useRef(null),events=useRef(null);
  useLayoutEffect(()=>{heading.current?.focus({preventScroll:true});},[]);
  return <main className="media-page" aria-labelledby="media-heading">
    <section className="media-hero" aria-label="PROONS workwear film">
      <HeroVideo src="/media/hero/hero.mp4" poster="/media/hero/hero-poster.jpg" label="PROONS workwear film"/>
      <div className="media-hero-caption">
        <h1 id="media-heading" tabIndex={-1} ref={heading}>Event</h1>
        <button className="media-hero-scroll" aria-label="Explore events" onClick={() => {
          events.current?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
          events.current?.focus({preventScroll:true});
        }}><span aria-hidden="true">↓</span></button>
      </div>
    </section>
    {mediaUpdates.map((update,index)=><article className="media-update" key={update.id} ref={index===0?events:undefined} tabIndex={index===0?-1:undefined}>
      <header className="media-update-heading"><h2>{update.title}</h2>{(update.category || update.year) && <p className="media-update-meta">{update.category}{update.year && <span>{update.year}</span>}</p>}</header>
      <EventGallery event={update} priority={index === 0}/>
      {update.paragraphs.length > 0 && <div className="media-update-description">
        <div className="media-update-copy">{update.paragraphs.map(p=><EventParagraph key={p} text={p}/>)}</div>
      </div>}
      {index===mediaUpdates.length-1&&<button className="media-next" onClick={()=>{clients.current?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});clients.current?.focus({preventScroll:true});}}>Our clients <span aria-hidden="true">↓</span></button>}
    </article>)}
    <section className="media-clients" ref={clients} tabIndex={-1} aria-labelledby="clients-heading">
      <div className="media-clients-heading"><h2 id="clients-heading">Proons On</h2></div>
      <ClientGallery disabled={disabled} onOpen={onClient}/>
    </section>
  </main>;
}
