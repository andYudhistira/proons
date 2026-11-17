import React from 'react';
import { modelLayout } from '../modelLayout';
import ResponsiveImage from './ResponsiveImage';
export default function Swatch({ material, index, copy, onOpen, onFocus }) {
 const position = modelLayout[index];
 return <button className="model-photo" data-index={index} tabIndex={copy ? -1 : 0} aria-hidden={copy || undefined} aria-label={`Lihat ${material.label}, pose ${material.pose}`} onClick={e => onOpen(material,e.currentTarget,e.detail === 0)} onFocus={onFocus} style={{left:position.x,top:position.y,width:position.width,height:position.height}}><ResponsiveImage src={material.image} sizes="(max-width: 650px) 70vw, 500px" alt="" draggable="false"/></button>;
}
