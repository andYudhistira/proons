import React from 'react';
import { logo } from '../materials';
import { contact, instagramHandle } from '../siteConfig';
export default function SiteFooter({ onHome, onAbout, onProducts, onMedia, onFaq, onContact, onSoon }) {
  const routeLink=(event,action)=>{event.preventDefault();action();};
  return <footer id="site-footer" className="site-footer" aria-label="PROONS footer">
    <div className="site-footer-main">
      <div className="site-footer-brand">
        <button className="footer-logo" onClick={onHome} aria-label="PROONS — back to home"><img src={logo} alt="PROONS" draggable="false"/></button>
        <p>Chef-inspired workwear for all.</p>
        <img className="footer-doodle" src="/assets/SUPERGRAPHIC-BALLOON-WHISK.png" alt="" aria-hidden="true"/>
      </div>
      <nav className="footer-group" aria-label="Explore PROONS"><h2>Explore</h2><a href="#/about" onClick={e=>routeLink(e,onAbout)}>About</a><a href="#/products/sage-berry" onClick={e=>routeLink(e,onProducts)}>Products</a><a href="#/media" onClick={e=>routeLink(e,onMedia)}>Media</a></nav>
      <nav className="footer-group" aria-label="Information"><h2>Information</h2><button onClick={e=>onContact(e.currentTarget)}>Contact Us</button>{['Shipping Policy','Terms & Conditions','Proons Partner Benefits'].map(label=><button key={label} onClick={e=>onSoon(label,e.currentTarget)}>{label}</button>)}<a href="#/faq" onClick={e=>routeLink(e,onFaq)}>FAQ</a></nav>
      <div className="footer-group footer-channels"><h2>Get in touch</h2><a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer">{contact.whatsapp} <span aria-hidden="true">↗</span></a><a href={contact.emailUrl}>{contact.email}</a><div className="footer-social"><h2>Follow along</h2><a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram · {instagramHandle} <span aria-hidden="true">↗</span></a></div></div>
    </div>
    <div className="site-footer-bottom"><span>© 2026 PROONS. All rights reserved.</span><button onClick={()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}>Back to top <span aria-hidden="true">↑</span></button></div>
  </footer>;
}
