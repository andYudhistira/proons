import React, { useEffect, useRef, useState } from 'react';
import { imageSource } from '../imageAssets';
import '../heroVideo.css';

export default function HeroVideo({ src, poster, label, className = '', withSound = false }) {
  const video = useRef(null);
  const pointer = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [controlsOpen, setControlsOpen] = useState(false);
  useEffect(() => {
    const player = video.current;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      if (reduced.matches) player.pause();
      else player.play().catch(() => {});
    };
    update();
    reduced.addEventListener('change', update);
    return () => { reduced.removeEventListener('change', update); player.pause(); };
  }, []);
  return <div className={`hero-video ${className}`} data-controls-visible={hovered || controlsOpen ? true : undefined}
    onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(true); }}
    onPointerLeave={() => setHovered(false)}>
    <video ref={video} muted={muted} loop playsInline preload="metadata"
      poster={imageSource(poster, 1600)}
      onPointerDown={event => { pointer.current = event.pointerType; }}
      onPointerCancel={() => { pointer.current = null; }}
      onClick={() => {
        if (pointer.current === 'touch' || pointer.current === 'pen') setControlsOpen(open => !open);
        pointer.current = null;
      }}
      aria-label={label} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
      <source src={src} type="video/mp4"/>
    </video>
    <div className="hero-video-controls">
      <button className="hero-video-toggle" type="button" aria-label={playing ? 'Pause video' : 'Play video'}
      onClick={() => { const player = video.current; if (player.paused) player.play().catch(() => {}); else player.pause(); }}>
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
        {playing ? <path d="M7 5h3v14H7zm7 0h3v14h-3z"/> : <path d="m8 5 11 7-11 7z"/>}
      </svg>
      </button>
      {withSound && <button className="hero-video-toggle" type="button" aria-label={muted ? 'Unmute video' : 'Mute video'} onClick={() => setMuted(current => !current)}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m11 5-5 4H3v6h3l5 4z"/>
          {muted ? <path d="m16 9 6 6m0-6-6 6"/> : <><path d="M15 8a6 6 0 0 1 0 8"/><path d="M18 5a10 10 0 0 1 0 14"/></>}
        </svg>
      </button>}
    </div>
  </div>;
}
