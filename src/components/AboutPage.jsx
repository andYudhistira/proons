import React, { useLayoutEffect, useRef } from 'react';
import AboutPhoto from './AboutPhoto';
import { aboutContent, aboutPhotos, aboutFeatures } from '../aboutContent';
import { logo } from '../materials';
export default function AboutPage({ onProducts, onContact }) {
  const heading = useRef(null), story = useRef(null);
  useLayoutEffect(() => {
    document.documentElement.classList.add('about-scroll-mode');
    heading.current?.focus({preventScroll:true});
    return () => document.documentElement.classList.remove('about-scroll-mode');
  }, []);
  return <main className="about-page" aria-labelledby="about-heading">
    <section className="about-hero" aria-label="Meet PROONS">
      <div className="about-hero-photos">{aboutPhotos.hero.map(photo => <AboutPhoto key={photo.slot} photo={photo}/>)}</div>
      <div className="about-hero-caption">
        <span className="about-eyebrow">MEET PROONS</span>
        <div className="about-signature"><img src={logo} alt="PROONS"/><h1 id="about-heading" tabIndex={-1} ref={heading}>ON.</h1></div>
        <button className="about-scroll" onClick={() => {story.current?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});story.current?.focus({preventScroll:true});}}>Our story <span aria-hidden="true">↓</span></button>
      </div>
    </section>
    <section className="about-statement" aria-label="Our point of view">
      <h2>{aboutContent.statement}</h2>
      <img src="/assets/SUPERGRAPHIC-PASTA.png" alt="" aria-hidden="true"/>
    </section>
    <section className="about-story" ref={story} tabIndex={-1} aria-labelledby="meet-heading">
      <div className="about-story-left">
        <div className="about-story-copy"><h2 id="meet-heading">Meet PROONS</h2>{aboutContent.introduction.map(text => <p key={text}>{text}</p>)}</div>
        <AboutPhoto photo={aboutPhotos.portrait}/>
      </div>
      <div className="about-story-right">
        <AboutPhoto photo={aboutPhotos.workspace}/>
        <div className="about-story-copy"><h2>The Idea</h2><p>{aboutContent.idea}</p></div>
      </div>
    </section>
    <section className="about-features" aria-labelledby="features-heading">
      <div className="about-section-heading"><h2 id="features-heading">In the details.</h2></div>
      <div className="about-feature-grid">{aboutFeatures.map((photo,index) => <figure key={photo.slot}>
        <figcaption><span className="about-feature-number">0{index+1}</span>{photo.label}</figcaption>
        <AboutPhoto photo={photo}/>
      </figure>)}</div>
      <div className="about-feature-actions" role="group" aria-label="Explore and contact"><button onClick={onProducts}>Explore collections <span aria-hidden="true">↗</span></button><button onClick={e => onContact(e.currentTarget)}>Contact us <span aria-hidden="true">↗</span></button></div>
    </section>
  </main>;
}
