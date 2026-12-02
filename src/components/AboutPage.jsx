import React, { useLayoutEffect, useRef } from 'react';
import AboutPhoto from './AboutPhoto';
import AboutFeature from './AboutFeature';
import AboutHeroVideo from './AboutHeroVideo';
import { aboutContent, aboutPhotos, aboutFeatures } from '../aboutContent';
import { logo } from '../materials';
import ResponsiveImage from './ResponsiveImage';
export default function AboutPage({ onProducts, onContact }) {
  const heading = useRef(null), story = useRef(null);
  useLayoutEffect(() => {
    document.documentElement.classList.add('about-scroll-mode');
    heading.current?.focus({preventScroll:true});
    return () => document.documentElement.classList.remove('about-scroll-mode');
  }, []);
  return <main className="about-page" aria-labelledby="about-heading">
    <section className="about-hero" aria-label="About PROONS">
      <AboutHeroVideo/>
      <div className="about-hero-caption">
        <div className="about-signature"><ResponsiveImage src={logo} sizes="110px" alt="PROONS"/><h1 id="about-heading" tabIndex={-1} ref={heading}>ON.</h1></div>
        <button className="about-scroll" aria-label="Our story" onClick={() => {story.current?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});story.current?.focus({preventScroll:true});}}><span aria-hidden="true">↓</span></button>
      </div>
    </section>
    <section className="about-statement" aria-label="Our point of view">
      <h2>{aboutContent.statement}</h2>
      <ResponsiveImage src="/assets/SUPERGRAPHIC-PASTA.png" sizes="(max-width: 650px) 85px, 320px" alt="" aria-hidden="true"/>
    </section>
    <section className="about-story" ref={story} tabIndex={-1} aria-labelledby="meet-heading">
      <div className="about-story-left">
        <div className="about-story-copy"><h2 id="meet-heading">Meet PROONS</h2>{aboutContent.introduction.map(text => <p key={text}>{text}</p>)}</div>
        <AboutPhoto photo={aboutPhotos.portrait}/>
      </div>
      <div className="about-story-right">
        <AboutPhoto photo={aboutPhotos.workspace}/>
     <div className="about-story-copy">
  <h2>The Idea</h2>
  {aboutContent.idea.map((paragraph, index) => (
    <p key={index}>{paragraph}</p>
  ))}
</div>
      </div>
    </section>
    <section className="about-features" aria-labelledby="features-heading">
      <div className="about-section-heading"><h2 id="features-heading">In the details.</h2></div>
      <div className="about-feature-grid">{aboutFeatures.map((photo,index) => <AboutFeature key={photo.slot} photo={photo} index={index}/>)}</div>
      <div className="about-feature-actions" role="group" aria-label="Explore and contact"><button onClick={onProducts}>Explore collections <span aria-hidden="true">↗</span></button><button onClick={e => onContact(e.currentTarget)}>Contact us <span aria-hidden="true">↗</span></button></div>
    </section>
    <section className="about-find-us" aria-labelledby="find-us-heading">
      <h2 id="find-us-heading">Find Us</h2>
      <div className="about-store-list">
        {aboutContent.stores.map(store => <article className="about-store" key={store.name}>
          <h3>{store.logo ? <ResponsiveImage className="about-store-logo" src={store.logo} sizes="(max-width: 650px) 180px, 240px" alt={store.name}/> : store.name}</h3>
          <address>{store.address}</address>
        </article>)}
      </div>
    </section>
  </main>;
}
