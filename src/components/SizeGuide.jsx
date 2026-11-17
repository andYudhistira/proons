import React from 'react';
import { productMeasurements } from '../productContent';
import { imageSource } from '../imageAssets';
export default function SizeGuide() {
  return <div className="product-size-guide">
    {/* Original embedded artwork from draft page 21, framed to match its slide crop. */}
    <svg className="apron-diagram" viewBox="517 -70 972 1110" role="img" aria-labelledby="apron-diagram-title">
      <title id="apron-diagram-title">Original PROONS apron diagram from the deck: A chest, B length, C width</title>
      <image href={imageSource('/products/size-guide/apron-deck.png')} width="2000" height="974"/>
      <g fill="var(--brand-black)" fontFamily="Euclid Circular A, sans-serif" fontSize="56">
        <text x="1000" y="10" textAnchor="middle">(A)</text>
        <text x="1315" y="665">(B)</text>
        <text x="1000" y="990" textAnchor="middle">(C)</text>
      </g>
    </svg>
    <dl className="product-measurements">{productMeasurements.map(({label,value})=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
  </div>;
}
