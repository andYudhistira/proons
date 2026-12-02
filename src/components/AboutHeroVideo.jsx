import React from 'react';
import HeroVideo from './HeroVideo';

export default function AboutHeroVideo() {
  return <HeroVideo className="about-hero-video" src="/about/hero/quirky.mp4"
    poster="/about/hero/quirky-poster.jpg" label="PROONS Quirky film" withSound/>;
}
