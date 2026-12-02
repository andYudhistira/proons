import React from 'react';
import { contact } from '../siteConfig';
import { informationPages } from '../informationContent';
import ResponsiveImage from './ResponsiveImage';
import { isPlainClick } from '../routes';
export default function SiteFooter({ onHome, onAbout, onProducts, onMedia, onFaq, onContact, onInformation, activeInformationId }) {
  const routeLink=(event,action)=>{if(!isPlainClick(event))return;event.preventDefault();action();};
  return <footer id="site-footer" className="site-footer" aria-label="PROONS footer">
    <div className="site-footer-main">
      <div className="site-footer-brand">
        <a href="/" className="footer-logo" onClick={event=>routeLink(event,onHome)} aria-label="PROONS — back to home"><ResponsiveImage src="/assets/PROONS-LOGO-(WHITE).png" sizes="240px" alt="PROONS" draggable="false"/></a>
        <p>Chef Inspired Workwear for All.</p>
        <ResponsiveImage className="footer-doodle" src="/assets/SUPERGRAPHIC-WINE.png" sizes="180px" alt="" aria-hidden="true"/>
      </div>
      <nav className="footer-group" aria-label="Explore PROONS"><h2>Explore</h2><a href="/about" onClick={e=>routeLink(e,onAbout)}>About</a><a href="/products" onClick={e=>routeLink(e,onProducts)}>Products</a><a href="/media" onClick={e=>routeLink(e,onMedia)}>Media</a></nav>
      <nav className="footer-group" aria-label="Information"><h2>Information</h2><button onClick={e=>onContact(e.currentTarget)}>Contact Us</button>{Object.entries(informationPages).map(([id,content])=><a key={id} href={`/${id}`} aria-current={activeInformationId===id?'page':undefined} onClick={e=>routeLink(e,()=>onInformation(id))}>{content.title}</a>)}<a href="/faq" onClick={e=>routeLink(e,onFaq)}>FAQs</a></nav>
      <div className="footer-group footer-channels">
        <h2>Get in touch</h2>
        <div className="footer-contact-links">
        <a className="footer-email" href={contact.emailUrl}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></svg>{contact.email}</a>
        <div className="footer-channel-icons">
          <a className="footer-icon-link" href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.4-4.8A8.5 8.5 0 1 1 20.5 11.6Z"/><path d="M8 7.5c-.5 0-1 .8-1 1.5 0 2.8 3.2 6 6 6 .7 0 1.5-.5 1.5-1l-2-1-.8.8a6 6 0 0 1-2.5-2.5l.8-.8-1-2Z"/></svg>
          </a>
          <a className="footer-icon-link" href={contact.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/></svg>
          </a>
        </div>
        </div>
      </div>
    </div>
    <div className="site-footer-bottom"><span>© 2026 PROONS. All rights reserved.</span><button onClick={()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}>Back to top <span aria-hidden="true">↑</span></button></div>
  </footer>;
}
