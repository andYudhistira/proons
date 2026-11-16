import React, { useLayoutEffect, useRef } from 'react';
import { faqItems } from '../faqContent';
import SmoothDetails from './SmoothDetails';
export default function FaqPage({ onContact }) {
  const heading=useRef(null);
  useLayoutEffect(()=>{heading.current?.focus({preventScroll:true});},[]);
  return <main className="faq-page" aria-labelledby="faq-heading">
    <div className="faq-layout">
      <header className="faq-intro"><h1 id="faq-heading" tabIndex={-1} ref={heading}>FAQ<span className="faq-plural">s</span></h1></header>
      <div className="faq-content">
        <div className="faq-list">{faqItems.map((item,index)=><SmoothDetails key={item.id} className="faq-item" open={index===0}>
          <summary><h2><span className="faq-number" aria-hidden="true">{String(index+1).padStart(2,'0')}</span>{item.question}</h2><span className="faq-toggle-icon" aria-hidden="true"/></summary>
          <div className="faq-answer"><p>{item.answer}</p></div>
        </SmoothDetails>)}</div>
        <div className="faq-help"><p>Still have a question?</p><button onClick={e=>onContact(e.currentTarget)}>Contact us <span aria-hidden="true">↗</span></button></div>
      </div>
    </div>
  </main>;
}
