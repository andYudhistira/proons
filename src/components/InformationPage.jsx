import React, { useLayoutEffect, useRef } from 'react';
import { informationPages } from '../informationContent';

export default function InformationPage({ pageId }) {
  const heading = useRef(null);
  const content = informationPages[pageId];
  useLayoutEffect(() => { heading.current?.focus({ preventScroll: true }); }, [pageId]);
  return <main className="information-page" lang="en" aria-labelledby="information-heading">
    <header className="information-intro"><h1 id="information-heading" ref={heading} tabIndex={-1}>{content.title}</h1></header>
    <div className="information-content">{content.sections.map((section, index) => <section key={section.heading} aria-labelledby={`information-section-${index}`}>
      <h2 id={`information-section-${index}`}>{section.heading}</h2>
      <p>{section.body}</p>
    </section>)}</div>
  </main>;
}
