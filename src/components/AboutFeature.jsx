import React, { useRef, useState } from 'react';
import AboutPhoto from './AboutPhoto';

export default function AboutFeature({ photo, index }) {
  const [expanded, setExpanded] = useState(false);
  const pointer = useRef('');
  const labelId = `about-feature-${index}-label`, descriptionId = `about-feature-${index}-description`;
  return <figure>
    <figcaption id={labelId}><span className="about-feature-number">0{index + 1}</span>{photo.label}</figcaption>
    <button type="button" className="about-feature-photo" aria-labelledby={labelId} aria-describedby={descriptionId} aria-controls={descriptionId} aria-expanded={expanded}
      onPointerEnter={event => { if (event.pointerType !== 'touch' && matchMedia('(any-hover: hover)').matches) setExpanded(true); }}
      onPointerLeave={event => { if (event.pointerType !== 'touch' && matchMedia('(any-hover: hover)').matches) setExpanded(false); }}
      onPointerDown={event => { pointer.current = event.pointerType; }}
      onPointerCancel={() => { pointer.current = ''; }}
      onFocus={event => { if (pointer.current !== 'touch' && event.currentTarget.matches(':focus-visible')) setExpanded(true); }}
      onBlur={() => setExpanded(false)}
      onClick={event => {
        if (pointer.current === 'touch' || event.detail === 0) setExpanded(value => !value);
        pointer.current = '';
      }}
      onKeyDown={event => { if (event.key === 'Escape') { event.preventDefault(); setExpanded(false); } }}>
      <AboutPhoto photo={photo} sizes="(max-width: 650px) 43vw, 23vw"/>
      <span className="about-feature-description" id={descriptionId} aria-hidden={!expanded}>{photo.description}</span>
    </button>
  </figure>;
}
