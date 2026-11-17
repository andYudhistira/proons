import React, { useLayoutEffect, useRef, useState } from 'react';
import { eventPhotos } from '../mediaAssets';
import MediaPhoto from './MediaPhoto';

export default function EventGallery({ event, priority = false }) {
  const photos = eventPhotos(event), count = photos.length + 1;
  const [active, setActive] = useState(0);
  const track = useRef(null), current = useRef(0), target = useRef(null), frame = useRef(null);
  const update = index => { current.current = index; setActive(index); };
  const slideLeft = index => track.current.children[index]?.offsetLeft || 0;
  const nearest = () => [...track.current.children].reduce((best, slide, index, slides) =>
    Math.abs(slide.offsetLeft - track.current.scrollLeft) < Math.abs(slides[best].offsetLeft - track.current.scrollLeft) ? index : best, 0);
  const go = index => {
    const next = Math.max(0, Math.min(count - 1, index));
    target.current = next;
    update(next);
    track.current.scrollTo({ left: slideLeft(next), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };
  const onScroll = () => {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const el = track.current;
      if (!el?.clientWidth) return;
      if (target.current !== null) {
        if (Math.abs(el.scrollLeft - slideLeft(target.current)) > 2) return;
        target.current = null;
      }
      update(nearest());
    });
  };
  const interrupt = () => {
    target.current = null;
    if (track.current?.clientWidth) update(nearest());
  };
  useLayoutEffect(() => {
    const el = track.current;
    const resize = () => {
      const index = Math.min(current.current, count - 1);
      target.current = null;
      el.scrollTo({ left: el.children[index]?.offsetLeft || 0, behavior: 'instant' });
      update(index);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    return () => { observer.disconnect(); cancelAnimationFrame(frame.current); };
  }, [count]);

  return <div className="event-gallery" role="region" aria-roledescription="carousel" aria-label={`${event.title} photos`}>
    <div className="event-gallery-track" ref={track} tabIndex={count > 1 ? 0 : -1} aria-label="Event photos" onScroll={onScroll} onPointerDown={interrupt} onWheel={interrupt} onKeyDown={event => {
      const moves = { ArrowRight: current.current + 1, ArrowLeft: current.current - 1, Home: 0, End: count - 1 };
      if (event.key in moves) { event.preventDefault(); go(moves[event.key]); }
    }}>
      <div className="event-gallery-slide media-event-layout" role="group" aria-roledescription="slide" aria-label={`Cover, 1 of ${count}`} aria-hidden={active !== 0 || undefined}>
        <MediaPhoto className="event-poster" photo={event.photos[0]} sizes="(max-width: 650px) 24vw, 20vw" loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined}/>
        <MediaPhoto className="event-venue" photo={event.photos[1]} sizes="(max-width: 650px) 62vw, 52vw" loading={priority ? 'eager' : 'lazy'}/>
        <MediaPhoto className="event-kitchen" photo={event.photos[2]} sizes="(max-width: 650px) 90vw, 16vw"/>
      </div>
      {photos.map((photo,index) => <div className="event-gallery-slide" key={photo.slot} role="group" aria-roledescription="slide" aria-label={`Photo ${index+1}, ${index+2} of ${count}`} aria-hidden={active !== index+1 || undefined}>
        <MediaPhoto photo={photo} className="event-gallery-photo" sizes="90vw" loading="lazy"/>
      </div>)}
    </div>
    {count > 1 && <div className="event-gallery-controls">
      <span role="status" aria-live="polite" aria-atomic="true">{String(active+1).padStart(2,'0')} / {String(count).padStart(2,'0')}</span>
      <button type="button" aria-label={`Previous ${event.title} photo`} disabled={active === 0} onClick={() => go(current.current-1)}>←</button>
      <button type="button" aria-label={`Next ${event.title} photo`} disabled={active === count-1} onClick={() => go(current.current+1)}>→</button>
    </div>}
  </div>;
}
